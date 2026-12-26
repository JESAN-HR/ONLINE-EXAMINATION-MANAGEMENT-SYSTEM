// Course content imported from sql/05_sample_data.sql. No accounts or student records.
const categories = [
  {"id":"1","name":"Mathematics","description":"Algebra, Calculus, Statistics and more"},
  {"id":"2","name":"Physics","description":"Mechanics, Thermodynamics, Electromagnetism"},
  {"id":"3","name":"Chemistry","description":"Organic, Inorganic and Physical Chemistry"},
  {"id":"4","name":"Computer Science","description":"Programming, Data Structures, Algorithms, DBMS"},
  {"id":"5","name":"English","description":"Grammar, Literature, Comprehension"}
];
const banks = [
  {"id":"1","name":"Mathematics Bank","category":"1"},
  {"id":"2","name":"Physics Bank","category":"2"},
  {"id":"3","name":"Chemistry Bank","category":"3"},
  {"id":"4","name":"Computer Science Bank","category":"4"},
  {"id":"5","name":"English Language Bank","category":"5"}
];
const questions = [
  {"id":"1","bank":"1","text":"What is the derivative of sin(x)?","difficulty":"easy","marks":1,"choices":["cos(x)","-cos(x)","-sin(x)","tan(x)"],"correct":0,"explanation":"The derivative of sin(x) is cos(x).","active":true,"author":"teacher"},
  {"id":"2","bank":"1","text":"Solve for x: 2x + 5 = 13","difficulty":"easy","marks":1,"choices":["x = 3","x = 4","x = 5","x = 6"],"correct":1,"explanation":"2x = 8, therefore x = 4.","active":true,"author":"teacher"},
  {"id":"3","bank":"1","text":"What is the value of log₁₀(1000)?","difficulty":"medium","marks":2,"choices":["2","3","4","5"],"correct":1,"explanation":"log₁₀(1000) = log₁₀(10³) = 3.","active":true,"author":"teacher"},
  {"id":"4","bank":"1","text":"The integral of 1/x dx is ln|x| + C.","difficulty":"medium","marks":1,"choices":["True","False"],"correct":0,"explanation":"Yes, ∫(1/x)dx = ln|x| + C.","active":true,"author":"teacher"},
  {"id":"5","bank":"1","text":"What is the sum of the first 10 natural numbers?","difficulty":"easy","marks":1,"choices":["45","50","55","60"],"correct":2,"explanation":"Sum = n(n+1)/2 = 10×11/2 = 55.","active":true,"author":"teacher"},
  {"id":"6","bank":"1","text":"The value of √(144) is 12.","difficulty":"easy","marks":1,"choices":["True","False"],"correct":0,"explanation":"12 × 12 = 144, so √144 = 12.","active":true,"author":"teacher"},
  {"id":"7","bank":"1","text":"What is the area of a circle with radius 7 cm? (π ≈ 22/7)","difficulty":"medium","marks":2,"choices":["144 cm²","154 cm²","164 cm²","174 cm²"],"correct":1,"explanation":"Area = πr² = (22/7)×49 = 154 cm².","active":true,"author":"teacher"},
  {"id":"8","bank":"2","text":"What is the SI unit of force?","difficulty":"easy","marks":1,"choices":["Watt","Joule","Newton","Pascal"],"correct":2,"explanation":"Force is measured in Newtons (N).","active":true,"author":"teacher"},
  {"id":"9","bank":"2","text":"An object in free fall accelerates at approximately 9.8 m/s².","difficulty":"easy","marks":1,"choices":["True","False"],"correct":0,"explanation":"Standard gravitational acceleration on Earth is ~9.8 m/s².","active":true,"author":"teacher"},
  {"id":"10","bank":"2","text":"What is the formula for kinetic energy?","difficulty":"medium","marks":2,"choices":["KE = mgh","KE = ½mv²","KE = mv","KE = F×d"],"correct":1,"explanation":"Kinetic Energy = ½ × mass × velocity².","active":true,"author":"teacher"},
  {"id":"11","bank":"2","text":"Sound travels faster in vacuum than in air.","difficulty":"medium","marks":1,"choices":["True","False"],"correct":1,"explanation":"Sound requires a medium; it cannot travel through vacuum.","active":true,"author":"teacher"},
  {"id":"12","bank":"2","text":"Which law states that every action has an equal and opposite reaction?","difficulty":"easy","marks":1,"choices":["Newton's First Law","Newton's Second Law","Newton's Third Law","Hooke's Law"],"correct":2,"explanation":"Newton's Third Law of Motion.","active":true,"author":"teacher"},
  {"id":"13","bank":"2","text":"What is the speed of light in vacuum (approx)?","difficulty":"medium","marks":2,"choices":["3×10⁸ m/s","3×10⁶ m/s","3×10¹⁰ m/s","3×10⁴ m/s"],"correct":0,"explanation":"c ≈ 3×10⁸ m/s.","active":true,"author":"teacher"},
  {"id":"14","bank":"2","text":"Work done is the dot product of force and displacement.","difficulty":"hard","marks":2,"choices":["True","False"],"correct":0,"explanation":"W = F·d·cos(θ), which is indeed the dot product.","active":true,"author":"teacher"},
  {"id":"15","bank":"3","text":"What is the atomic number of Carbon?","difficulty":"easy","marks":1,"choices":["4","6","8","12"],"correct":1,"explanation":"Carbon has atomic number 6.","active":true,"author":"teacher"},
  {"id":"16","bank":"3","text":"Water is a compound of Hydrogen and Oxygen.","difficulty":"easy","marks":1,"choices":["True","False"],"correct":0,"explanation":"H₂O = 2 Hydrogen + 1 Oxygen.","active":true,"author":"teacher"},
  {"id":"17","bank":"3","text":"What is the pH of a neutral solution at 25°C?","difficulty":"easy","marks":1,"choices":["0","5","7","14"],"correct":2,"explanation":"A neutral solution has pH = 7.","active":true,"author":"teacher"},
  {"id":"18","bank":"3","text":"Which gas is produced when zinc reacts with dilute HCl?","difficulty":"medium","marks":2,"choices":["Oxygen","Carbon Dioxide","Hydrogen","Chlorine"],"correct":2,"explanation":"Zn + 2HCl → ZnCl₂ + H₂↑","active":true,"author":"teacher"},
  {"id":"19","bank":"3","text":"Avogadro Number is 6.022 × 10²³.","difficulty":"medium","marks":1,"choices":["True","False"],"correct":0,"explanation":"The Avogadro constant NA = 6.022×10²³ mol⁻¹.","active":true,"author":"teacher"},
  {"id":"20","bank":"3","text":"Which is the most electronegative element?","difficulty":"hard","marks":2,"choices":["Oxygen","Chlorine","Fluorine","Nitrogen"],"correct":2,"explanation":"Fluorine (F) is the most electronegative element.","active":true,"author":"teacher"},
  {"id":"21","bank":"4","text":"Which data structure uses LIFO order?","difficulty":"easy","marks":1,"choices":["Queue","Stack","Tree","Graph"],"correct":1,"explanation":"A Stack follows Last-In-First-Out (LIFO).","active":true,"author":"teacher"},
  {"id":"22","bank":"4","text":"What does SQL stand for?","difficulty":"easy","marks":1,"choices":["Structured Question Language","Simple Query Language","Structured Query Language","Sequential Query Logic"],"correct":2,"explanation":"SQL = Structured Query Language.","active":true,"author":"teacher"},
  {"id":"23","bank":"4","text":"The time complexity of binary search is O(log n).","difficulty":"medium","marks":1,"choices":["True","False"],"correct":0,"explanation":"Binary search divides the search space in half each step → O(log n).","active":true,"author":"teacher"},
  {"id":"24","bank":"4","text":"Which sorting algorithm has the best average-case complexity?","difficulty":"hard","marks":3,"choices":["Bubble Sort","Selection Sort","Merge Sort","Insertion Sort"],"correct":2,"explanation":"Merge Sort has average O(n log n) complexity.","active":true,"author":"teacher"},
  {"id":"25","bank":"4","text":"In OOP, what is encapsulation?","difficulty":"medium","marks":2,"choices":["Inheriting properties from a parent class","Binding data and methods together in a class","Overriding parent methods","Creating multiple instances"],"correct":1,"explanation":"Encapsulation = bundling data and methods together.","active":true,"author":"teacher"},
  {"id":"26","bank":"4","text":"A primary key can contain NULL values.","difficulty":"easy","marks":1,"choices":["True","False"],"correct":1,"explanation":"Primary keys must be NOT NULL and unique.","active":true,"author":"teacher"},
  {"id":"27","bank":"4","text":"Which protocol is used for secure web communication?","difficulty":"medium","marks":2,"choices":["HTTP","FTP","HTTPS","SMTP"],"correct":2,"explanation":"HTTPS (HTTP Secure) uses SSL/TLS encryption.","active":true,"author":"teacher"},
  {"id":"28","bank":"5","text":"Which of the following is a synonym for \"happy\"?","difficulty":"easy","marks":1,"choices":["Sad","Joyful","Angry","Tired"],"correct":1,"explanation":"\"Joyful\" means very happy.","active":true,"author":"teacher"},
  {"id":"29","bank":"5","text":"A sentence must have a subject and a predicate.","difficulty":"easy","marks":1,"choices":["True","False"],"correct":0,"explanation":"Every complete sentence needs both a subject and predicate.","active":true,"author":"teacher"},
  {"id":"30","bank":"5","text":"Choose the correct spelling:","difficulty":"medium","marks":1,"choices":["Accomodate","Accommodate","Acomodate","Accomdate"],"correct":1,"explanation":"The correct spelling is \"accommodate\" (double c, double m).","active":true,"author":"teacher"},
  {"id":"31","bank":"5","text":"An adjective modifies a verb.","difficulty":"medium","marks":1,"choices":["True","False"],"correct":1,"explanation":"Adjectives modify nouns; adverbs modify verbs.","active":true,"author":"teacher"},
  {"id":"32","bank":"5","text":"Which literary device is used in \"The wind howled angrily\"?","difficulty":"hard","marks":2,"choices":["Simile","Metaphor","Personification","Alliteration"],"correct":2,"explanation":"Attributing human emotion to wind is personification.","active":true,"author":"teacher"}
];
const exams = [
  {"id":"1","title":"Mathematics Fundamentals","description":"Basic algebra and calculus","category":"1","passing":5,"duration":30,"shuffle":false,"limit":2,"status":"active","items":[{"id":"1","marks":2},{"id":"2","marks":2},{"id":"3","marks":2},{"id":"4","marks":2},{"id":"5","marks":2}],"author":"teacher","start":0,"end":0},
  {"id":"2","title":"Physics Basics","description":"Newton laws and kinematics","category":"2","passing":5,"duration":45,"shuffle":true,"limit":1,"status":"active","items":[{"id":"8","marks":2},{"id":"9","marks":2},{"id":"10","marks":2},{"id":"11","marks":2},{"id":"12","marks":2}],"author":"teacher","start":0,"end":0},
  {"id":"3","title":"Chemistry Essentials","description":"Atomic structure and reactions","category":"3","passing":5,"duration":40,"shuffle":false,"limit":1,"status":"active","items":[{"id":"15","marks":2},{"id":"16","marks":2},{"id":"17","marks":2},{"id":"18","marks":2},{"id":"19","marks":2}],"author":"teacher","start":0,"end":0},
  {"id":"4","title":"CS Fundamentals","description":"Data structures and algorithms","category":"4","passing":7,"duration":60,"shuffle":true,"limit":2,"status":"active","items":[{"id":"21","marks":2},{"id":"22","marks":2},{"id":"23","marks":2},{"id":"24","marks":2},{"id":"25","marks":2},{"id":"26","marks":2},{"id":"27","marks":2}],"author":"teacher","start":0,"end":0},
  {"id":"5","title":"English Grammar Test","description":"Grammar, vocabulary and comprehension","category":"5","passing":3,"duration":25,"shuffle":false,"limit":1,"status":"active","items":[{"id":"28","marks":2},{"id":"29","marks":2},{"id":"30","marks":2}],"author":"teacher","start":0,"end":0},
  {"id":"6","title":"Advanced Mathematics","description":"Integration and differential equations","category":"1","passing":6,"duration":60,"shuffle":true,"limit":1,"status":"draft","items":[{"id":"1","marks":2},{"id":"3","marks":3},{"id":"6","marks":2},{"id":"7","marks":3}],"author":"teacher","start":0,"end":0},
  {"id":"7","title":"Physics Advanced Topics","description":"Electromagnetism and optics","category":"2","passing":5,"duration":50,"shuffle":false,"limit":1,"status":"draft","items":[{"id":"8","marks":2},{"id":"10","marks":2},{"id":"12","marks":2},{"id":"13","marks":2},{"id":"14","marks":2}],"author":"teacher","start":0,"end":0},
  {"id":"8","title":"Computer Networks Quiz","description":"OSI model, protocols, networking","category":"4","passing":4,"duration":30,"shuffle":true,"limit":1,"status":"draft","items":[{"id":"22","marks":2},{"id":"26","marks":3},{"id":"27","marks":2}],"author":"teacher","start":0,"end":0}
];

const uid = () => crypto.randomUUID();
const find = (list,id) => list.find(x=>x.id===id);
const total = exam => exam.items.reduce((sum,item)=>sum+item.marks,0);
class Invalid extends Error {}
function check(ok,message="Invalid request.") { if(!ok) throw new Invalid(message); }
function field(v,max=100,optional=false) {
  check(typeof v==="string" && (optional || v.trim()) && v.length<=max,"Check your form fields and try again.");
  return v.trim();
}
function number(v,max,min=1) {
  const n=Number(v);
  check(Number.isInteger(n)&&n>=min&&n<=max,"Enter a number between "+min+" and "+max+".");
  return n;
}
function initial(name,owner) {
  const demo=!owner;
  const people=demo ? [
    {id:"student",name:"Alex Morgan",role:"student"},
    {id:"teacher",name:"Sara Lee",role:"instructor"},
    {id:"admin",name:"Sam Rivera",role:"admin"}
  ] : [{id:owner.id,name:owner.name,role:"admin"}];
  const state=structuredClone({name,people,questions,exams,banks,categories,attempts:[],invite:uid()});
  if(!demo) {
    for(const q of state.questions) q.author=owner.id;
    for(const e of state.exams) { e.author=owner.id; e.status="draft"; }
  }
  return state;
}
function grade(state,a,now) {
  const exam=find(state.exams,a.exam);
  a.done=Math.min(now,a.deadline);
  a.score=exam.items.reduce((sum,item)=>sum+(a.answers[item.id]===find(state.questions,item.id).correct?item.marks:0),0);
  a.total=total(exam);
  a.percent=Math.round(10000*a.score/a.total)/100;
  a.grade=["A+","A","B+","B","C","F"][[95,85,75,65,50,0].findIndex(x=>a.percent>=x)];
  a.passed=a.score>=exam.passing;
}
function update(state,person,data,now,demo) {
  const {people,questions,exams,categories,banks,attempts}=state;
  const {action,id}=data;
  const admin=person.role==="admin", student=person.role==="student";
  const owns=item=>item&&(admin||item.author===person.id);
  const exam=find(exams,id), question=find(questions,id);
  const cat=find(categories,data.category);
  const bank=find(banks,data.bank);
  if(action==="read") return false;
  if(action==="start" && student) {
    check(exam && exam.status==="active" && exam.start<=now && (!exam.end||exam.end>now),"Exam is unavailable.");
    const past=attempts.filter(a=>a.student===person.id&&a.exam===id);
    if(past.some(a=>!a.done)) return false;
    check(past.length<exam.limit,"Attempt limit reached.");
    const order=exam.items.map(i=>i.id);
    if(exam.shuffle) for(let i=order.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1));
      [order[i],order[j]]=[order[j],order[i]];
    }
    const deadline=Math.min(now+exam.duration*60000,exam.end||Infinity);
    attempts.unshift({id:uid(),exam:id,student:person.id,started:now,deadline,order,answers:{},number:past.length+1});
  } else if(["save","submit"].includes(action)&&student) {
    const a=find(attempts,id);
    check(a&&a.student===person.id,"Attempt not found.");
    if(a.done) return false;
    for(const key of a.order) {
      if(Object.hasOwn(data.answers,key)) a.answers[key]=number(data.answers[key],find(questions,key).choices.length-1,0);
    }
    if(action==="submit") grade(state,a,now);
  } else if(action==="question"&&!student) {
    check(bank&&questions.length<300,"Choose a bank. Each class can hold up to 300 questions.");
    const opts=data.type==="tf"?["True","False"]:[data.a,data.b,data.c,data.d].map(v=>field(v,250));
    check(["easy","medium","hard"].includes(data.difficulty),"Choose a difficulty.");
    questions.unshift({id:uid(),author:person.id,bank:bank.id,text:field(data.text,600),choices:opts,
      correct:number(data.correct,opts.length-1,0),marks:number(data.marks,100),difficulty:data.difficulty,
      explanation:field(data.explanation,500,true),active:true});
  } else if(action==="exam"&&!student) {
    check(cat&&exams.length<100,"Choose a category. Each class can hold up to 100 exams.");
    check(Array.isArray(data.items)&&data.items.length&&data.items.length<=50,"Select between 1 and 50 questions.");
    const items=data.items.map(i=>{
      const q=find(questions,i.id);
      check(q?.active&&find(banks,q.bank).category===cat.id,"Select active questions from the chosen category.");
      return {id:q.id,marks:number(i.marks,100)};
    });
    check(new Set(items.map(i=>i.id)).size===items.length);
    const start=number(data.start,8640000000000000,0),end=number(data.end,8640000000000000,0);
    check(!end||end>Math.max(start,now),"Closing time must follow the start time and be in the future.");
    exams.unshift({id:uid(),author:person.id,category:cat.id,title:field(data.title),description:field(data.description,400,true),
      duration:number(data.duration,1440),passing:number(data.passing,total({items})),limit:number(data.limit,20),
      start,end,shuffle:!!data.shuffle,status:data.publish?"active":"draft",items});
  } else if(action==="status"&&!student&&owns(exam)) {
    check(["draft","active","cancelled","completed"].includes(data.status));
    exam.status=data.status;
  } else if(action==="toggle"&&!student&&owns(question)) {
    question.active=!question.active;
  } else if(action==="deleteQuestion"&&!student&&owns(question)) {
    check(!exams.some(e=>find(e.items,id)),"A linked exam uses this question.");
    questions.splice(questions.indexOf(question),1);
  } else if(action==="deleteExam"&&!student&&owns(exam)) {
    check(!attempts.some(a=>a.exam===id),"This exam has student attempts.");
    exams.splice(exams.indexOf(exam),1);
  } else if(action==="member"&&admin) {
    const target=find(people,id);
    check(target&&target.role!=="admin"&&["student","instructor"].includes(data.role));
    check(!demo||target.extra,"Built-in demo accounts are fixed.");
    target.role=data.role;
    target.disabled=!!data.disabled;
    target.name=field(data.name,60);
  } else if(action==="addPerson"&&admin&&demo) {
    check(people.length<50&&["instructor","student"].includes(data.role));
    people.push({id:uid(),role:data.role,name:field(data.name,60),extra:true});
  } else if(["category","bank"].includes(action)&&admin) {
    const isBank=action==="bank", list=isBank?banks:categories;
    const name=field(data.name,70);
    check((!isBank||cat)&&list.length<60);
    check(!list.some(x=>x.name.toLowerCase()===name.toLowerCase()&&x.id!==id),"This name is already taken.");
    if(id) { const item=find(list,id); check(item); item.name=name; }
    else list.push({id:uid(),name,...(isBank?{category:cat.id}:{})});
  } else if(action==="deleteCategory"&&admin) {
    check(find(categories,id)&&!banks.some(b=>b.category===id)&&!exams.some(e=>e.category===id),"Remove linked banks and exams first.");
    categories.splice(categories.indexOf(find(categories,id)),1);
  } else if(action==="deleteBank"&&admin) {
    check(find(banks,id)&&!questions.some(q=>q.bank===id),"Remove linked questions first.");
    banks.splice(banks.indexOf(find(banks,id)),1);
  } else if(action==="renew"&&admin) state.invite=uid();
  else throw new Invalid("This action is unavailable.");
  return true;
}
function view(s,person,now,demo) {
  const student=person.role==="student",admin=person.role==="admin";
  const exams=s.exams.filter(e=>admin||(student ? e.status==="active"||s.attempts.some(a=>a.student===person.id&&a.exam===e.id):e.author===person.id));
  const attempts=s.attempts.filter(a=>student?a.student===person.id:!!find(exams,a.exam));
  const reviewed=new Set(attempts.filter(a=>a.done).flatMap(a=>a.order));
  const started=new Set(attempts.flatMap(a=>a.order));
  const questions=student?s.questions.filter(q=>started.has(q.id)).map(q=>reviewed.has(q.id)?q:
    {id:q.id,text:q.text,choices:q.choices}):s.questions;
  return {now,person,name:s.name,invite:admin&&!demo?s.invite:null,exams,attempts,questions,
    people:student?[person]:s.people,banks:s.banks,categories:s.categories};
}
export {check,field,find,initial,grade,update,view,Invalid,uid};
