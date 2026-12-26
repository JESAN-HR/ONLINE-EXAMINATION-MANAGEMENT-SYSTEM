(function client() {
  const $=id=>document.getElementById(id),root=$("root"),modal=$("dialog");
  const esc=x=>String(x??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const paths={
    cap:"M2 9 12 4 22 9 12 14Z M6 11v6q6 5 12 0v-6M22 9v7",
    Dashboard:"M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
    Exams:"M8 5H5v16h14V5h-3M8 3h8v4H8zM9 12h6M9 16h4",
    Results:"M4 20V10M12 20V4M20 20v-7", History:"M3 11a9 9 0 1 1 2 7M3 5v6h6m3-4v6l3 2",
    down:"m6 9 6 6 6-6",clock:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2",
    paper:"M6 3h9l4 4v14H5V3h1M14 3v5h5M9 12h6M9 16h5",
    check:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0m-13 0 3 3 5-6",
    trophy:"M7 3h10v6a5 5 0 0 1-10 0zM7 5H3q0 7 5 7m9-7h4q0 7-5 7m-4 2v6m-4 1h8",
    percent:"m5 19 14-14M10 7a3 3 0 1 1-6 0 3 3 0 0 1 6 0m10 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0",
    math:"M4 3h16v18H4zM8 7h8M8 11h.4M12 11h.4M16 11h.4M8 15h.4M12 15h.4M16 15v3M8 18h.4M12 18h.4",
    atom:"M5 5C-3 13 13 26 19 19S10 0 5 5ZM19 5C11-2-2 14 5 19S25 10 19 5ZM12 12h.1",
    flask:"M9 3h6m-5 0v7L4 19q-1 2 2 2h12q3 0 2-2l-6-9V3M8 14h8",
    code:"m7 6-5 6 5 6m10-12 5 6-5 6M14 4l-4 16",
    Categories:"M3 5h7l3 3h8v12H3z",
    book:"M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14",
    Users:"M15 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0M3 21q0-6 8-6t8 6M18 5q5 3 0 6m1 4q3 1 3 5",
    close:"m6 6 12 12M6 18 18 6",plus:"M12 5v14M5 12h14"
  };
  const icon=k=>`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9"><path d="${paths[k]||paths.book}"/></svg>`;
  const tile=(k,color="")=>`<span class="icon ${color}">${icon(k)}</span>`;
  const subject=id=>tile(["book","math","atom","flask","code","book"][+id]||"book",["","violet","","green","orange","rose"][+id]||"");
  const button=(text,act,id="",cls="")=>`<button type="button" class="${cls}" data-action="${act}" data-id="${esc(id)}">${text}</button>`;
  const link=(text,page)=>button(text,"page",page,"link");
  const opt=(id,name,value)=>`<option value="${esc(id)}" ${id===value?"selected":""}>${esc(name)}</option>`;
  const select=(key,items,value)=>`<select name="${key}" aria-label="${key}">${items.map(x=>opt(x.id??x,x.name??x,value)).join("")}</select>`;
  const input=(key,label,type="text",extra="required maxlength=100")=>`<label>${label}<input type="${type}" name="${key}" ${extra}></label>`;
  const form=(type,body,submit,id="")=>`<form class="stack" data-form="${type}" data-id="${id}">${body}<button class="primary">${submit}</button></form>`;
  const panel=(title,body,extra="")=>`<section class="panel"><div class="title"><h2>${title}</h2>${extra}</div>${body||'<div class="empty">Nothing here yet.</div>'}</section>`;
  const tag=(text,on=true)=>`<span class="tag ${on?"":"off"}">${esc(text)}</span>`;
  const date=(ts,time=false)=>new Date(ts).toLocaleString("en-GB",{day:"numeric",month:"short",year:"numeric",...(time?{hour:"2-digit",minute:"2-digit"}:{})});
  const first=(list,id)=>list.find(x=>x.id===id);
  const title=x=>x.charAt(0).toUpperCase()+x.slice(1);
  const avg=arr=>arr.length?Math.round(arr.reduce((a,b)=>a+b.percent,0)/arr.length)+"%":"—";
  const stats=rows=>`<div class="stats">${rows.map(([k,col,label,val])=>`<div class="stat">${tile(k,col)}<div><small>${label}</small><b>${val}</b></div></div>`).join("")}</div>`;
  let messageTimer,timer,state,me,student,admin,finished,available,offset=0,page="Dashboard",detail="",session=JSON.parse(sessionStorage.getItem("oems")||"null");
  const invite=new URLSearchParams(location.search);
  const classroom=invite.get("classroom"),code=invite.get("code");
  const demo=profile=>({demo:true,profile});
  let account;
  function wall(register=false) {
    clearInterval(timer);
    modal.close();
    state=null; session=null;account=null;
    sessionStorage.removeItem("oems");
    document.title=(register?"Create account":"Sign in")+" · OEMS";
    root.innerHTML=`<main class="gate">
      <section class="welcome">
        <div class="brand">${icon("cap")}OEMS</div>
        <div class="intro"><h1>Online Examination<br>Management System</h1>
          <p>Take timed exams, review your answers and follow your progress in one place.</p>
        </div>
        <img src="/books.webp" alt="">
      </section>
      <section class="credentials">
        <div class="brand mobile-brand">${icon("cap")}OEMS</div>
        <div class="access">
          <h2>${register?"Create your account":"Welcome back"}</h2>
          <p>${classroom&&code?"Sign in or register to join your classroom.":register?"Choose a role to get started.":"Sign in to your exam dashboard."}</p>
          <form class="stack" data-form="${register?'register':'login'}">
           ${register?input('name','Full name','text','required autocomplete="name" maxlength=60 placeholder="Your full name"')+`<label>Account type${select("role",[{id:"student",name:"Student"},{id:"instructor",name:"Instructor"}])}</label>`:""}
           ${input('username','Username','text','required autocomplete="username" minlength=3 maxlength=50 pattern="[a-zA-Z0-9_]{3,50}" placeholder="Enter your username"')}
           <label for="password">Password</label>
           <div class="password"><input id="password" name="password" type="password" required minlength=8 maxlength=128 autocomplete="${register?"new-password":"current-password"}" placeholder="${register?"At least 8 characters":"Enter your password"}">${button("Show","reveal","","link")}</div>
           ${register?input('confirm','Confirm password','password','required minlength=8 maxlength=128 autocomplete="new-password" placeholder="Re-enter your password"'):""}
           <p class="danger" id="form-error" role="alert" hidden></p>
           <button class="primary">${register?"Create account":"Sign in"}</button>
          </form>
          <div class="switch">${register?"Already registered?":"New to OEMS?"} ${button(register?"Sign in":"Create account",register?"login":"register","","link")}</div>
        </div>
      </section></main>`;
  }
  async function enter(){
    account=await send({action:"home"});
    session??=account.classes.length?{classroom:account.classes[0].id}:demo(account.role==="instructor"?"teacher":"student");
    try{await load("read",{},"Dashboard","")}
    catch(e){if(!account) return;session=demo("student");await load("read",{},"Dashboard","");notify(e.message)}
    if(classroom&&code&&location.search.includes("classroom="))await rooms();
  }
  const notify=msg=>{clearTimeout(messageTimer);$("toast").textContent=msg;messageTimer=setTimeout(()=>$("toast").textContent="",4600)};
  function dialog(title,body) {
    modal.innerHTML=`<div class="title"><h2>${title}</h2>${button(icon("close")+"<span>Close</span>","close","","plain")}</div>${body}`;
    modal.showModal();
  }
  async function send(payload) {
    const res=await fetch("/api",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});
    const result=await res.json();
    if(res.status===401)wall(); if(!res.ok)throw Error(result.error||"Could not connect. Try again.");
    return result;
  }
  async function load(action="read",data={},next=page,id=detail){
    const active=session;
    const result=await send({...session,...data,action});
    if(active!==session)return;
    state=result;me=state.person;student=me.role==="student";admin=me.role==="admin";
    offset=state.now-Date.now();
    sessionStorage.oems=JSON.stringify(session);
    finished=state.attempts.filter(a=>a.done).sort((a,b)=>b.done-a.done);
    available=state.exams.filter(e=>e.status==="active"&&e.start<=state.now&&(!e.end||e.end>state.now)&&finished.filter(a=>a.exam===e.id).length<e.limit);
    if(action==="start") id=state.attempts.find(a=>a.exam===data.id&&!a.done).id;
    if(next==="take"&&first(finished,id))next="review";
    modal.close();show(next,id);
  }
  async function switchTo(next) {
    const old=session;session=next;
    try{await load("read",{},"Dashboard","");history.replaceState(null,"","/")}
    catch(e){session=old;throw e}
  }
  async function rooms(){
    const {classes,role}=await send({action:"home"});
    const join=classroom&&code&&location.search.includes("classroom=");
    dialog(join?"Join classroom":"My classrooms",`<div class="stack">
      ${join?form("join","<p>Accept this invitation to join as a student.</p>","Join classroom"):""}
      ${classes.map(c=>button(esc(c.name),"room",c.id)).join("")}
      ${role==="instructor"?form("create",input("title","New classroom name","text","required maxlength=80"),"Create classroom"):
       classes.length||join?"":"<p>Open an invitation link from your instructor to join a classroom.</p>"}
      <hr><small>Practice mode is your private sandbox. Your practice scores stay separate from shared classrooms.</small>
      ${button("Open practice mode","profile",role==="instructor"?"teacher":"student")}</div>`);
  }
  function header(){
    const tabs=student?["Dashboard","Exams","Results","History"]:["Dashboard","Exams","Questions",...(admin?["Users","Categories"]:[]),"Results"];
    const ident=me.name.trim().split(/\s+/).slice(0,2).map(x=>x[0]).join("").toUpperCase();
    return `<header><div class="wrap bar"><button type="button" class="brand plain" data-action="page" data-id="Dashboard">${icon("cap")}OEMS</button>
      <nav>${tabs.map(tab=>button(icon(tab)+tab,"page",tab,page===tab?"active":"")).join("")}</nav>
      <div class="end flex">${button(icon("Users")+"Classrooms","rooms","","btn")}<details class="account"><summary class="flex" title="Account and demo roles"><span class="avatar">${esc(ident)}</span><div>${esc(me.name.slice(0,19))}<small>${title(me.role)}${session.demo?" demo":""}</small></div>${icon("down")}</summary>
      <div class="menu">${session.demo?`<small>Switch practice role</small>${[["student","Student"],["teacher","Instructor"],["admin","Admin"]].map(([id,name])=>button(name,"profile",id)).join("")}<hr>${button("Reset demo","reset")}`:`<small>${esc(state.name)}</small>${button("Practice mode","profile","student")}`}<hr>${button("Sign out","logout")}</div></details></div></div></header>`;
  }
  const examName=id=>esc(first(state.exams,id)?.title);
  const categoryName=id=>esc(first(state.categories,id)?.name);
  const personName=id=>esc(first(state.people,id)?.name);
  const marks=e=>e.items.reduce((sum,i)=>sum+i.marks,0);
  const ongoing=e=>state.attempts.find(a=>!a.done&&a.exam===e.id);
  function listing(e) {
    const open=available.includes(e)||ongoing(e);
    const meta=`<div class="meta"><span>${icon("clock")}${e.duration} min</span><span>${icon("paper")}${e.items.length} questions</span><span class="optional">${marks(e)} marks</span></div>`;
    return `<div class="item">${subject(e.category)}<div><h3>${esc(e.title)}</h3>${meta}
      ${page==="Exams"&&e.start>state.now?`<small>Opens ${date(e.start,true)}</small>`:""}
      ${page==="Exams"&&e.end?`<small> Closes ${date(e.end,true)}</small>`:""}</div>
      ${student?open?button(ongoing(e)?"Resume":"Start exam","open",e.id,"start end"):`<span class="end">${tag(e.start>state.now?"Upcoming":"Closed",false)}</span>`:
      `<div class="tools end">${tag(title(e.status),e.status==="active")}${button("Manage","manage",e.id)}</div>`}</div>`;
  }
  function result(a) {
    const e=first(state.exams,a.exam);
    return button(`${subject(e.category)}<span><strong>${esc(e.title)}</strong><small>${student?date(a.done):personName(a.student)+" · "+date(a.done)}</small></span><span class="end score">${Math.round(a.percent)}%<small class="tag ${a.passed?"":"fail"}">${a.passed?"Passed":"Failed"}</small></span>`,"review",a.id,"item result");
  }
  function dashboard(){
    const count=available.length;
    const greeting=student?`Welcome back, ${esc(me.name.split(" ")[0])}!`:title(me.role)+" dashboard";
    const desc=student?(count?`You have <b>${count} exam${count===1?"":"s"}</b> available to take.${session.demo?" Ready to practice?":""}`:"You're all caught up. Check your results below."):esc(state.name)+" · Manage exams and track student progress.";
    return `<section class="hero"><div><h1>${greeting}</h1><p>${desc}</p>${student?button(icon("Exams")+"Browse exams","page","Exams","primary"):button(icon("plus")+"Create exam","page","newExam","primary")}</div>
      <img src="/books.webp" alt=""></section>${student?
      stats([["Exams","","Exams taken",finished.length],["percent","violet","Average score",avg(finished)],["check","green","Exams passed",finished.filter(a=>a.passed).length],["trophy","orange","Best grade",finished.slice().sort((a,b)=>b.percent-a.percent)[0]?.grade||"—"]]):
      stats([["Exams","","Total exams",state.exams.length],["book","violet","Questions",state.questions.length],["check","green","Submissions",finished.length],["Results","orange","Average score",avg(finished)]])}
      <div class="split">${panel(student?"Available exams":"My exams",(student?available:state.exams).slice(0,5).map(listing).join(""),link("View all","Exams"))}
      <div class="stack">${panel("Recent results",finished.slice(0,4).map(result).join("")||'<div class="empty">Completed exams and scores will appear here.</div>',link("View all","Results"))}
      ${!student?panel("Quick actions",`<div class="stack section">${button("Add question","page","newQuestion")}${admin?button("Manage users","page","Users"):""}</div>`):""}</div></div>`;
  }


  function examsPage(){
    const list=student?state.exams.filter(e=>e.status==="active"||ongoing(e)):state.exams;
    return `<div class="stack"><div class="tools"><input id="search" placeholder="Search exams" aria-label="Search exams">${select("category",[{id:"",name:"All subjects"},...state.categories])}${student?"":button("Create exam","page","newExam","primary")}</div>
      ${panel("Exams",list.map(e=>`<div data-filter="${e.category}">${listing(e)}</div>`).join("")+'<div class="empty" id="none" hidden>No matching exams.</div>')}</div>`;
  }
  const values=()=>Object.fromEntries(new FormData($("answers")));
  let queue=Promise.resolve();
  function saveAnswers() {
    const data={...session,action:"save",id:detail,answers:values()};
    $("saving").textContent="Saving…";
    queue=queue.then(()=>send(data)).then(()=>{
      if($("saving"))$("saving").textContent="Answers saved";
    }).catch(()=>{if($("saving"))$("saving").textContent="Save failed. Check connection."});
  }
  async function finish() {
    clearInterval(timer);
    const id=detail,answers=values();
    modal.close();
    await queue;
    await load("submit",{id,answers},"review",id);
  }
  function attemptPage(){
    const a=first(state.attempts,detail),e=first(state.exams,a.exam),done=!!a.done;
    if(!done)timer=setInterval(()=>{
      const sec=Math.max(0,Math.ceil((a.deadline-Date.now()-offset)/1000));
      $("clock").textContent=Math.floor(sec/60)+":"+String(sec%60).padStart(2,"0");
      if(!sec)finish().catch(err=>notify(err.message));
    },250);
    return `<div class="exam stack"><div class="row"><h1>${esc(e.title)}</h1>${link(done?"Back to results":"Save and exit",done?"Results":"Dashboard")}</div>
      ${done?`<div class="panel pad stack"><div class="row"><h2>${esc(a.grade)} · ${a.percent}%</h2>${tag(a.passed?"Passed":"Failed",a.passed)}</div>
       <p>${a.score} of ${a.total} marks · Attempt ${a.number} · ${date(a.done,true)} · ${Math.max(1,Math.ceil((a.done-a.started)/60000))} min</p></div>`:
       `<div class="panel pad timer"><div class="row"><b id="count">${Object.keys(a.answers).length} of ${a.order.length} answered</b><small id="saving"></small><b id="clock" aria-label="Time left">…</b></div><progress id="progress" value="${Object.keys(a.answers).length}" max="${a.order.length}"></progress></div>`}
      <form id="answers" class="stack">${a.order.map((id,index)=>{
        const q=first(state.questions,id),item=first(e.items,id);
        return `<section class="panel pad stack"><div class="row"><small>Question ${index+1} of ${a.order.length}</small><small>${done?(a.answers[id]===q.correct?item.marks:0)+" / ":""}${item.marks} marks</small></div>
          <h2>${esc(q.text)}</h2>${q.choices.map((answer,i)=>{
            const chosen=a.answers[id]===i;
            return `<label class="choice ${done?i===q.correct?"good":chosen?"bad":"":""}">${done?"":`<input type="radio" name="${id}" value="${i}" ${chosen?"checked":""}>`}${String.fromCharCode(65+i)}. ${esc(answer)}${done&&chosen?" (your answer)":""}${done&&i===q.correct?" ✓":""}</label>`;
          }).join("")}${done?`<p>${a.answers[id]==null?"Unanswered. ":""}${esc(q.explanation)}</p>`:""}</section>`;
      }).join("")}${done?link("Back to results","Results"):button("Submit exam","confirm","","primary")}</form></div>`;
  }
  function resultsPage(){
    const list=page==="History"?state.attempts:finished;
    return `<div class="stack">${!student?`<div class="tools">${select("report",[{id:"",name:"All exams"},...state.exams.map(e=>({id:e.id,name:e.title}))],detail)}${button("Refresh","refresh")}</div>
      ${statsFor(list.filter(a=>!detail||a.exam===detail))}`:""}
      ${panel(page==="History"?"Exam history":student?"My results":"Student results",list.filter(a=>!detail||a.exam===detail).map(a=>a.done?result(a):listing(first(state.exams,a.exam))).join(""))}</div>`;
  }
  function statsFor(arr) {
    return stats([["Exams","","Submissions",arr.length],["percent","violet","Average score",avg(arr)],["check","green","Passed",arr.filter(a=>a.passed).length],["trophy","orange","Highest score",arr.length?Math.round(Math.max(...arr.map(a=>a.percent)))+"%":"—"]]);
  }
  function questionsPage(){
    return `<div class="stack"><div class="tools"><input id="search" placeholder="Search questions" aria-label="Search questions">${select("category",[{id:"",name:"All subjects"},...state.categories])}${button("Add question","page","newQuestion","primary")}</div>${panel("Question bank",state.questions.map(q=>{
      const b=first(state.banks,q.bank);
      return `<div class="item" data-filter="${b.category}">${subject(b.category)}<div><h3>${esc(q.text)}</h3><small>${esc(b.name)} · ${title(q.difficulty)} · ${q.marks} marks${q.active?"":" · Disabled"}</small></div>${button("View","question",q.id,"end")}</div>`;
    }).join("")+'<div class="empty" id="none" hidden>No matching questions.</div>')}</div>`;
  }
  function newQuestion(){
    return form("question",`<div class="two"><label>Question bank${select("bank",state.banks)}</label><label>Type${select("type",[{id:"mcq",name:"Multiple choice"},{id:"tf",name:"True or false"}])}</label></div>
      ${input("text","Question","text","required maxlength=600")}<div class="two" id="options">${["a","b","c","d"].map(key=>input(key,"Option "+key.toUpperCase(),"text","required maxlength=250")).join("")}</div>
      <div class="two"><label>Correct answer<span id="correct">${correctSelect(false)}</span></label><label>Difficulty${select("difficulty",["easy","medium","hard"])}</label></div>${input("marks","Marks","number","required min=1 max=100 value=1")}${input("explanation","Explanation (optional)","text","maxlength=500")}`,"Save question");
  }
  const correctSelect=tf=>select("correct",(tf?["True","False"]:["A","B","C","D"]).map((name,id)=>({name,id})));
  function options(category) {
    return state.questions.filter(q=>q.active&&first(state.banks,q.bank).category===category).map(q=>`<div class="row"><label class="flex"><input type="checkbox" name="pick" value="${q.id}">${esc(q.text)}</label><input style="width:80px;flex:none" aria-label="Marks for question" type="number" name="marks_${q.id}" value="${q.marks}" min="1" max="100"></div>`).join("")||"<p>Add questions for this subject first.</p>";
  }
  function newExam(){
    return form("exam",`${input("title","Exam title")}${input("description","Description (optional)","text","maxlength=400")}
      <div class="two">${input("duration","Duration in minutes","number","required min=1 max=1440 value=30")}${input("limit","Attempts allowed","number","required min=1 max=20 value=1")}
      ${input("start","Opens (default is now)","datetime-local","")}${input("end","Closes (optional)","datetime-local","")}</div>
      <label>Subject${select("category",state.categories)}</label><div class="row"><h3>Choose questions</h3>${button("Select all","all")}</div>
      <div id="items" class="stack">${options(state.categories[0]?.id)}</div><hr>
      <div class="row"><b id="total">0 marks selected</b>${input("passing","Pass mark","number","required min=1 value=1")}</div>
      <label class="flex"><input type="checkbox" name="shuffle">Shuffle question order</label>
      <label class="flex"><input type="checkbox" name="publish" checked>Publish immediately</label>`,"Save exam");
  }
  function categoriesPage(){
    return `<div class="split">${panel("Categories",state.categories.map(c=>`<div class="item">${subject(c.id)}${esc(c.name)}${button("Edit","category",c.id,"end")}</div>`).join(""),button("Add","category","","link"))}
      ${panel("Question banks",state.banks.map(b=>`<div class="item"><div>${esc(b.name)}<br><small>${categoryName(b.category)}</small></div>${button("Edit","bank",b.id,"end")}</div>`).join(""),button("Add","bank","","link"))}</div>`;
  }
  function usersPage(){
    return `<div class="stack">${!session.demo?`<div class="panel pad stack"><h2>Invite students</h2><p>Anyone with this link can join as a student after signing in. Promote an instructor from the member list.</p>
      <input readonly aria-label="Invitation link" id="invitation" value="${esc(location.origin+"/?classroom="+session.classroom+"&code="+state.invite)}"><div class="tools">${button("Copy link","copy","","primary")}${button("Replace link","renew")}</div></div>`:""}
      ${panel("Class members",state.people.map(p=>`<div class="item"><div><h3>${esc(p.name)}</h3><small>${title(p.role)}${p.disabled?" · Disabled":""}</small></div>${p.role!=="admin"&&(!session.demo||p.extra)?button("Edit","member",p.id,"end"):""}${p.extra&&!p.disabled?button("Try profile","profile",p.id):""}</div>`).join(""),session.demo?button("Add user","member","","link"):button("Refresh","refresh","","link"))}</div>`;
  }
  function show(next,id=""){
    clearInterval(timer); page=next;detail=id;
    const content=({Dashboard:dashboard,Exams:examsPage,Results:resultsPage,History:resultsPage,Questions:questionsPage,Users:usersPage,Categories:categoriesPage,take:attemptPage,review:attemptPage,
     newExam:()=>`<div class="exam panel pad stack"><div class="row"><h1>Create exam</h1>${link("Cancel","Exams")}</div>${newExam()}</div>`,
     newQuestion:()=>`<div class="exam panel pad stack"><div class="row"><h1>Add question</h1>${link("Cancel","Questions")}</div>${newQuestion()}</div>`})[page]()
    root.innerHTML=header()+`<main class="wrap">${content}</main><footer class="wrap">OEMS · Online Examination Management System${session.demo?" · Practice mode":""}</footer>`;
    document.title=({newExam:"Create exam",newQuestion:"Add question",take:"Exam",review:"Review"}[page]||page)+" · OEMS";
    window.scrollTo(0,0);
    if($("none"))filter();
  }
  function filter(){
    const query=$("search").value.toLowerCase(),category=document.querySelector("[name=category]").value;
    const rows=[...document.querySelectorAll("[data-filter]")];
    rows.forEach(el=>el.hidden=!!((category&&el.dataset.filter!==category)||!el.textContent.toLowerCase().includes(query)));
    $("none").hidden=rows.some(el=>!el.hidden);
  }
  function updateTotal(){
    const f=new FormData($("items").closest("form"));
    $("total").textContent=f.getAll("pick").reduce((sum,id)=>sum+Number(f.get("marks_"+id)),0)+" marks selected";
  }


  document.addEventListener("input",e=>{
    if(e.target.id==="search")filter();
    if(e.target.closest("#items"))updateTotal();
  });
  document.addEventListener("change",e=>{
    const {name,value}=e.target;
    if(e.target.closest("#answers")){
      const n=Object.keys(values()).length;
      $("count").textContent=n+" of "+$("progress").max+" answered";
      $("progress").value=n;
      saveAnswers();
    } else if(name==="category"&&$("search")&&!modal.open)filter();
    else if(name==="category"&&$("items")){$("items").innerHTML=options(value);updateTotal()}
    else if(name==="report")show("Results",value);
    else if(name==="type"){
      const tf=value==="tf";
      $("options").hidden=tf;$("options").querySelectorAll("input").forEach(el=>el.disabled=tf);
      $("correct").innerHTML=correctSelect(tf);
    }
  });
  document.addEventListener("submit",async event=>{
    event.preventDefault();
    const f=event.target,type=f.dataset.form;
    if(!type)return;
    const data=new FormData(f),fields=Object.fromEntries(data);
    const btn=event.submitter;
    if(btn)btn.disabled=true;
    try {
      const id=f.dataset.id;
      if(type==="login"||type==="register"){
        await send({...fields,action:type});
        await enter();return;
      }
      if(type==="create"||type==="join"){
        const r=await send({...fields,action:type,classroom,code});
        await switchTo({classroom:r.id});return;
      }
      if(type==="exam"){
        fields.items=data.getAll("pick").map(id=>({id,marks:data.get("marks_"+id)}));
        for(const k of ["start","end"])fields[k]=fields[k]?new Date(fields[k]).getTime():0;
      }
      await load(type,{...fields,id},type==="question"?"Questions":type==="exam"?"Exams":page,"");
      notify(type==="exam"?(fields.publish?"Exam published":"Draft saved"):"Changes saved");
    }catch(e){if($("form-error")){$("form-error").hidden=false;$("form-error").textContent=e.message;return}
      notify(e.message);if(modal.open){let msg=modal.querySelector("[role=alert]");if(!msg){msg=document.createElement("p");msg.className="danger";msg.setAttribute("role","alert");modal.append(msg)}msg.textContent=e.message}}
    finally{if(btn)btn.disabled=false}
  });
  async function click(action,id){
    if(action==="close"){modal.close();history.replaceState(null,"","/");return}
    if(action==="login"||action==="register")return wall(action==="register");
    if(action==="reveal"){
      const pw=$("password");pw.type=pw.type==="text"?"password":"text";
      pw.nextElementSibling.textContent=pw.type==="text"?"Hide":"Show";return;
    }
    if(action==="logout"){await queue;await send({action:"logout"});history.replaceState(null,"","/");wall();return}
    if(action==="rooms")return rooms();
    if(action==="room")return switchTo({classroom:id});
    if(action==="profile")return switchTo(demo(id));
    if(action==="reset"){
      dialog("Reset demo?",'<div class="stack"><p>Reset your practice exams and clear your practice scores. Your shared classrooms will stay unchanged.</p>'+button("Reset practice data","resetPractice","","primary")+'</div>');return;
    }
    if(action==="resetPractice"){
      await send({action:"reset",demo:true});
      await switchTo(demo("student"));return;
    }
    if(action==="copy"){
      $("invitation").select();await navigator.clipboard.writeText($("invitation").value);notify("Invitation copied");return;
    }
    if(action==="page"){await queue;return load("read",{},id,"")}
    if(action==="review")return show("review",id);
    if(action==="refresh")return load();
    if(action==="all"){$("items").querySelectorAll("[name=pick]").forEach(i=>i.checked=true);updateTotal();return}
    if(action==="confirm"){
      const left=$("progress").max-$("progress").value;
      dialog("Submit exam?",`<div class="stack"><p>${left?left+" unanswered. ":"All questions answered. "}You won’t be able to change your answers after submitting.</p>${button("Submit now","finish","","primary")}</div>`);return;
    }
    if(action==="finish")return finish();
    if(action==="open"||action==="manage"){
      const e=first(state.exams,id),a=ongoing(e);
      if(student&&a)return show("take",a.id);
      dialog(esc(e.title),`<div class="stack"><p>${esc(e.description)}</p><p>${e.items.length} questions · ${e.duration} min · ${marks(e)} marks<br>Pass mark ${e.passing} · ${e.limit} attempt${e.limit===1?"":"s"} allowed${e.end?"<br>Closes "+date(e.end,true):""}</p>
       ${student?button("Begin exam","start",id,"primary"):form("status",select("status",["draft","active","completed","cancelled"],e.status),"Update status",id)+button("View results","report",id)+button("Delete exam","deleteExam",id,"danger")}</div>`);return;
    }
    if(action==="report"){modal.close();return show("Results",id)}
    if(action==="start")return load("start",{id},"take");
    if(action==="question"){
      const q=first(state.questions,id);
      dialog("Question details",`<div class="stack"><h3>${esc(q.text)}</h3>${q.choices.map((c,i)=>`<span class="choice ${i===q.correct?"good":""}">${esc(c)}${i===q.correct?" ✓":""}</span>`).join("")}<p>${esc(q.explanation)}</p>
       ${admin||q.author===me.id?button(q.active?"Disable":"Enable","toggle",id)+button("Delete question","deleteQuestion",id,"danger"):""}</div>`);return;
    }
    if(action==="member"){
      const p=first(state.people,id);
      dialog(p?"Edit user":"Add practice user",form(p?"member":"addPerson",input("name","Display name","text",`required maxlength=60 value="${esc(p?.name)}"`)+select("role",["student","instructor"],p?.role)+(p?`<label class="flex"><input type="checkbox" name="disabled" ${p.disabled?"checked":""}>Disable access</label>`:""),"Save user",id));return;
    }
    if(["bank","category"].includes(action)){
      const bank=action==="bank",x=first(bank?state.banks:state.categories,id);
      dialog((id?"Edit ":"Add ")+(bank?"question bank":"category"),form(action,input("name","Name","text",`required maxlength=70 value="${esc(x?.name)}"`)+(bank&&!id?select("category",state.categories):""),"Save",id)+(id?button("Delete",bank?"deleteBank":"deleteCategory",id,"link danger"):""));return;
    }
    if(action.startsWith("delete")||action==="renew"){
      const renew=action==="renew";
      dialog(renew?"Replace invitation?":"Delete this item?",'<div class="stack"><p>'+(renew?"The old link will stop working. Current members will keep access.":"This action cannot be undone.")+'</p>'+button(renew?"Replace link":"Delete","approved-"+action,id,"danger")+'</div>');return;
    }
    await load(action.replace(/^approved-/,""),{id});
  }
  document.addEventListener("click",async event=>{
    const el=event.target.closest("[data-action]");
    if(!event.target.closest("summary"))document.querySelector("details")?.removeAttribute("open");
    if(!el||el.disabled)return;
    el.disabled=true;
    try{await click(el.dataset.action,el.dataset.id)}
    catch(e){notify(e.message);if(modal.open){const p=document.createElement("p");p.className="danger";p.textContent=e.message;modal.append(p)}}
    finally{el.disabled=false}
  });
  async function boot(){
    try{await enter()}catch(err){if(!$("form-error")){wall();notify(err.message)}}
  }
  window.addEventListener("pageshow",e=>{if(e.persisted)location.reload()});
  boot();
})()