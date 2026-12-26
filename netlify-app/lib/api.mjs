import {scrypt,randomBytes,timingSafeEqual,createHash} from 'node:crypto';
import {promisify} from 'node:util';
import {check,field,find,initial,grade,update,view,Invalid,uid} from './exams.mjs';

const hash=val=>createHash('sha256').update(val).digest('hex');
const derive=(password,salt)=>promisify(scrypt)(password,salt,64,{N:32768,r:8,p:2,maxmem:64*1024*1024});
const headers={'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'};
const reply=(value,status=200,cookie)=>Response.json(value,{status,headers:cookie?{...headers,'Set-Cookie':cookie}:headers});
const validID=x=>typeof x==='string'&&/^[0-9a-f-]{36}$/.test(x);

// A conditional write keeps one student's answer from overwriting another's.
async function change(store,key,edit) {
  for(let retry=0;retry<6;retry++){
    const prev=await store.getWithMetadata(key,{type:'json'});
    const next=edit(prev?.data);
    if(!next)return prev?.data;
    const write=await store.setJSON(key,next,prev?{onlyIfMatch:prev.etag}:{onlyIfNew:true});
    if(write.modified)return next;
  }
  throw new Invalid('Another update just arrived. Please try again.');
}
async function account(store,data,ip) {
  const time=Date.now();
  const username=field(data.username,50).toLowerCase();
  check(/^[a-z0-9_]{3,50}$/.test(username),'Enter 3–50 letters, digits or underscores.');
  check(typeof data.password==='string'&&data.password.length>=8&&data.password.length<=128,'Password must be 8–128 characters.');
  await change(store,'limit/'+hash(ip),prev=>{
    const limit=prev&&prev.until>time?prev:{until:time+600000,n:0};
    check(limit.n<40,'Too many attempts. Try again in 10 minutes.');
    limit.n++;return limit;
  });
  const key='accounts/'+username;
  if(data.action==='register'){
    const name=field(data.name,60);
    check(data.password===data.confirm,'Passwords must match.');
    check(['student','instructor'].includes(data.role));
    const salt=randomBytes(16).toString('hex');
    const secret=(await derive(data.password,salt)).toString('hex');
    const write=await store.setJSON(key,{id:uid(),name,username,secret,salt,role:data.role,classes:[]},{onlyIfNew:true});
    check(write.modified,'That username is taken.');
  } else {
    const user=await store.get(key,{type:'json'});
    const candidate=await derive(data.password,user?.salt??'0'.repeat(32));
    check(user&&timingSafeEqual(candidate,Buffer.from(user.secret,'hex')),'Incorrect username or password.');
  }
  return username;
}

export async function handle(req,store,ip='local') {
  try{
    if(req.method!=='POST')return reply({error:'Use POST.'},405);
    const origin=req.headers.get('origin');
    check(!origin||origin===new URL(req.url).origin);
    check(req.headers.get('content-type')==='application/json');
    const raw=await req.text();check(raw.length<20000);
    const data=JSON.parse(raw);
    check(data&&typeof data.action==='string');
    const token=req.headers.get('cookie')?.match(/(?:^|;\s*)oems_session=([a-f0-9]{64})(?:;|$)/)?.[1];
    const key=token?'sessions/'+hash(token):null;
    const suffix='; HttpOnly; SameSite=Lax; Path=/'+(new URL(req.url).protocol==='https:'?'; Secure':'');
    if(data.action==='logout'){
      if(key)await store.delete(key);
      return reply({ok:true},200,'oems_session=; Max-Age=0'+suffix);
    }
    if(['login','register'].includes(data.action)){
      const username=await account(store,data,ip);
      const value=randomBytes(32).toString('hex');
      await store.setJSON('sessions/'+hash(value),{username,until:Date.now()+43200000});
      if(key)await store.delete(key);
      return reply({ok:true},200,'oems_session='+value+'; Max-Age=43200'+suffix);
    }
    const login=key&&await store.get(key,{type:'json'});
    if(!login||login.until<Date.now())return reply({error:'Please sign in to continue.'},401);
    const accountKey='accounts/'+login.username;
    const user=await store.get(accountKey,{type:'json'});
    check(user);
    if(data.action==='home')return reply({signed:true,name:user.name,role:user.role,classes:user.classes});
    const remember=async(id,name)=>{
      await change(store,accountKey,u=>{
        if(u.classes.some(c=>c.id===id))return;
        check(u.classes.length<100,'Classroom limit reached.');
        u.classes.push({id,name});return u;
      });
      return reply({id});
    };
    if(data.action==='create'){
      check(user.role==='instructor','Only instructor accounts can create classrooms.');
      check(user.classes.length<100,'Classroom limit reached.');
      const state=initial(field(data.title,80),{id:uid(),name:user.name});
      state.members={[user.id]:state.people[0].id};
      const id=uid();
      await store.setJSON('classes/'+id,state,{onlyIfNew:true});
      return remember(id,state.name);
    }
    const demo=data.demo===true;
    check(demo||validID(data.classroom),'Select a classroom.');
    const roomKey=demo?'practice/'+user.id:'classes/'+data.classroom;
    if(data.action==='reset'&&demo){await store.delete(roomKey);return reply({ok:true})}
    if(!demo&&data.action==='join'){
      const room=await change(store,roomKey,state=>{
        check(state,'Classroom not found.');
        if(state.members[user.id])return;
        check(state.invite===data.code&&state.people.length<100,'Invalid invitation or classroom is full.');
        const id=uid();
        state.members[user.id]=id;
        state.people.push({id,name:user.name,role:'student'});
        return state;
      });
      return remember(data.classroom,room.name);
    }
    let response;
    await change(store,roomKey,prev=>{
      const s=prev??(demo?initial('Practice classroom'):null);
      check(s,'Classroom not found.');
      const now=Date.now();
      const me=find(s.people,demo?data.profile:s.members[user.id]);
      check(me&&!me.disabled,'Profile unavailable. Choose another account.');
      if(demo&&['teacher','student'].includes(me.id))me.name=user.name;
      let changed=false;
      for(const a of s.attempts)if(!a.done&&a.deadline<=now){grade(s,a,now);changed=true}
      changed=update(s,me,data,now,demo)||changed;
      response=view(s,me,now,demo);
      if(changed){
        check(JSON.stringify(s).length<900000,'Classroom storage limit reached.');
        return s;
      }
    });
    return reply(response);
  }catch(error){
    if(error instanceof Invalid||error instanceof SyntaxError)return reply({error:error instanceof Invalid?error.message:'Invalid data.'},400);
    console.error('OEMS request failed',error.name);
    return reply({error:'Unable to load the classroom. Please retry.'},500);
  }
}
