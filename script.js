// ===== BODY =====
document.body.setAttribute(
  "style",
  "margin:0;font-family:Arial, sans-serif;background:#f4f6f8;"
);

//  HEADER 
const header = document.createElement("header");
header.textContent = "My JavaScript Final Project";
header.setAttribute(
  "style",
  "background:#190064;color:white;padding:15px;text-align:center;font-size:18px;"
);

//  NAV 
const nav = document.createElement("nav");
nav.setAttribute(
  "style",
  "background:#333;display:flex;align-items:center;justify-content:center;position:relative;flex-wrap:wrap;padding:10px;"
);

//  NAV LINKS 
const navLinks = document.createElement("div");
navLinks.setAttribute("style","display:flex;align-items:center;flex-wrap:wrap;");

const pages = ["Home","About","Service","Contact"];

pages.forEach(page=>{
  const link=document.createElement("span");
  link.textContent=page;
  link.setAttribute(
    "style",
    "color:white;margin:0 15px;cursor:pointer;font-size:16px;padding:8px;transition:0.3s;"
  );
  link.onmouseenter=()=>link.style.color="red";
  link.onmouseleave=()=>link.style.color="white";
  link.onclick=()=>showContent(page);
  navLinks.appendChild(link);
});;

// HAMBURGER 
const hamburger=document.createElement("div");
hamburger.innerHTML="&#9776;";
hamburger.setAttribute(
  "style",
  "position:absolute;right:20px;top:10px;font-size:28px;color:white;cursor:pointer;"
);



//  MENU 
const menu=document.createElement("div");
menu.setAttribute(
  "style",
  "position:fixed;top:0;right:-250px;width:250px;height:100%;background:#222;color:white;padding-top:80px;transition:0.3s;z-index:10;"
);

pages.forEach(page=>{
  const item=document.createElement("div");
  item.textContent=page;
  item.setAttribute(
    "style",
    "padding:15px;text-align:center;cursor:pointer;border-bottom:1px solid #444;"
  );
  item.onmouseenter=()=>item.style.background="#444";
  item.onmouseleave=()=>item.style.background="transparent";
  item.onclick=()=>{
    showContent(page);
    menu.style.right="-250px";
  };
  menu.appendChild(item);
});

hamburger.onclick=()=>{
  menu.style.right = menu.style.right==="0px" ? "-250px" : "0px";
};

// MAIN 
const main=document.createElement("main");
main.setAttribute(
  "style",
  "min-height:300px;padding:20px;text-align:center;width:90%;max-width:600px;margin:20px auto;"
);



function showHome() {
  main.innerHTML = `
    <h2>Welcome to My JavaScript Project</h2>

    <p>
      This project is built entirely using JavaScript. All parts of the website,
      including the header, navigation menu, pages, and content, are dynamically
      created using <strong>document.createElement()</strong>.
    </p>
    <p>
      The project includes practical examples from <strong>Chapter 7</strong>,
      <strong>Chapter 8</strong>, and <strong>Chapter 9</strong>, where users can
      interact with different features without reloading the page.
    </p>

    <p>
      This single-page application demonstrates how JavaScript can be used to build
      a complete and interactive website without using HTML files.
    </p>
  `;
}



// ABOUT PAGE 
function showAbout() {
  main.innerHTML = "";
  const aboutSection = document.createElement("section");
  aboutSection.setAttribute(
  "style",
    "max-width:600px;width:90%;margin:30px auto;background:#fff;padding:25px;border-radius:8px;box-shadow:0 0 10px rgba(0,0,0,0.1);text-align:center;");

  const img = document.createElement("img");
  img.src = "image.jpg";
  img.alt = "My Photo";
  img.setAttribute(
  "style",
    "width:120px;height:120px;border-radius:50%;");

  const title = document.createElement("h2");
  title.textContent = "About Me";
  title.setAttribute(
  "style", "#190064"); 

  const info = [
    { label: "Name", value: "Fatima Faarax C/qaadir" },
    { label: "ID", value: "CS1500937" },
    { label: "Phone", value: "617692759" },
    { label: "Email", value: "phatimafarax@gmail.com" },
    { label: "University & Class", value: "Jazeera University CS / IT" }
  ];

  info.forEach(i => {
    const p = document.createElement("p");
    p.innerHTML = `<strong>${i.label}:</strong> ${i.value}`;
    p.style.margin = "6px 0";
    p.style.fontSize = "14px";
    aboutSection.appendChild(p);
  });

  const skillsTitle = document.createElement("h3");
  skillsTitle.textContent = "My Skills";
  skillsTitle.style.color = "red";

  const skillsList = document.createElement("ul");
  skillsList.style.listStyle = "none";
  skillsList.style.padding = "0";

  const skills = ["HTML", "CSS", "JavaScript", "Problem Solving"];
  skills.forEach(skill => {
    const li = document.createElement("li");
    li.textContent = skill;
    li.setAttribute(
  "style",
      "background:#eef0f4;margin:5px 0;padding:5px;border-radius:5px;");
    skillsList.appendChild(li);
  });

  
  const refTitle = document.createElement("h3");
  refTitle.textContent = "References";
  refTitle.setAttribute("style","margin-top:10px;color:red;");

  const refList = document.createElement("ul");
  refList.setAttribute("style", "list-style:none;padding:0;");

  const references = [
     { text: "tourism", url: "https://tourism.gov.so/" },
    { text: "theblondeabroad", url: "https://www.theblondeabroad.com/" }
  ];

  references.forEach(ref => {
    const li = document.createElement("li");
    li.setAttribute("style", "margin:5px 0;");
    const a = document.createElement("a");
    a.textContent = ref.text;
    a.setAttribute("href", ref.url);
    a.setAttribute("target", "_blank");
    a.setAttribute("style","text-decoration:none;color:#190064;font-weight:bold;");
    li.appendChild(a);
    refList.appendChild(li);
  });


  aboutSection.append(img, title, skillsTitle, skillsList , refTitle, refList);
  main.appendChild(aboutSection);
}



function clearOutput() { main.innerHTML = ""; }

function addLine(text) {
  const p = document.createElement("p");
  p.textContent = text;
  p.setAttribute(
  "style",
    "background:#fff;padding:8px;border-left:4px solid #190064;margin:5px 0;");
  main.appendChild(p);
}

// Chapter 7 Examples 
function exampleOne() { 
  clearOutput(); 
  let student = { 
    name: "Fatima Faarax", 
    age: 20, 
    faculty: "Computer Science" 
   }; 
  addLine("Name: "+student.name); 
  addLine("Age: "+student.age); 
  addLine("Faculty: "+student.faculty);
   }
function exampleTwo() { 
  clearOutput(); 
  function Lecturer(name,id,age,subject){ 
    this.name=name; 
    this.id=id; 
    this.age=age; 
    this.subject=subject; 
  } 
  let lec=new Lecturer("Maxamed Cali",1001,30,"Web Development"); 
  addLine("Name: "+lec.name); 
  addLine("ID: "+lec.id); 
  addLine("Age: "+lec.age); 
  addLine("Subject: "+lec.subject); 
}
function exampleThree() { 
  clearOutput(); 
  class Fruit { 
    constructor(type,color,price){
      this.type=type;
      this.color=color;
      this.price=price;
    } 
  } 
  let fruit=new Fruit("Mango","yellow",1); 
  addLine("Type: "+fruit.type); 
  addLine("Color: "+fruit.color); 
  addLine("Price: $"+fruit.price); 
}
function exampleFour() { 
  clearOutput(); 
  let person={
    name:"Salma",
    age:35,
    city:"Mogadisho"
  }; 
  addLine("Original Age: "+person.age); 
  person.age=20; 
  person.gender="Female"; 
  addLine("Modified Age: "+person.age); 
  addLine("Gender: "+person.gender);
 }
function exampleFive() { 
  clearOutput(); 
  let car= {
    brand:"Toyota",start:
    function(){
      return "Car brand is "+this.brand;
    }
  }; 
  addLine(car.start()); 
}
function exampleSix() { 
  clearOutput(); 
  let teacher={
    name:"Maxamed",
    age:30,
    id:1234
  }; 
  for(let key in teacher){ 
    addLine(key+" : "+teacher[key]); 
  } 
}
function exampleSeven() { 
  clearOutput(); 
  let user={
    name:"Fatima",
    age:20,
    city:"Mogadisho"
  }; 
  Object.keys(user).forEach(k=>addLine(k+":"+user[k])); 
}
function exampleEight() { 
  clearOutput(); 
  let user={
    name:"Fatima",
    age:20,
    city:"Mogadisho"
  }; 
  Object.values(user).forEach(v=>addLine(v)); 
}
function exampleNine() { 
  clearOutput(); 
  let user={
    name:"Fatima",
    age:20,
    city:"Mogadisho"
  }; 
  Object.entries(user).forEach(([k,v])=>addLine(k+" : "+v)); 
}
function exampleTen() { 
  clearOutput(); 
  let data=
  '{"car":"Toyota","year":2024}'; 
  addLine(data); 
}
function exampleEleven() { 
  clearOutput(); 
  let jsondata=
  '{"name":"Fatima","age":20,"faculty":"CS & IT"}'; 
  let obj=JSON.parse(jsondata); 
  addLine("{name :\""+obj.name+"\", age:"+obj.age+", faculty :\""+obj.faculty+"\"}"); 
}
function exampletwelve() { 
  clearOutput(); 
  let country={
    name:"Fatima",
    age:20,
    faculty:"CS & IT"
  }; 
  addLine(JSON.stringify(country)); 
}

const chapter7Examples = [
  { name: "Example One Object Literal", fn: exampleOne },
  { name: "Example Two Constructor Function", fn: exampleTwo },
  { name: "Example Three Class Syntax", fn: exampleThree },
  { name: "Example Four Object Modify", fn: exampleFour },
  { name: "Example Five Object Method", fn: exampleFive },
  { name: "Example Six For-in Loop", fn: exampleSix },
  { name: "Example Seven (Keys)", fn: exampleSeven },
  { name: "Example Eight (Values)", fn: exampleEight },
  { name: "Example Nine (Entries)", fn: exampleNine },
  { name: "Example Ten JSON String", fn: exampleTen },
  { name: "Example Eleven JSON to Object", fn: exampleEleven },
  { name: "Example Twelve Object to JSON", fn: exampletwelve }
];


// Chapter 8 Examples Functions

function chap8Example1() { 
  clearOutput(); 
  let p = document.createElement("p"); 
  p.textContent = "This paragraph is created using createElement()"; 
  main.appendChild(p); 
}
function chap8Example2() { 
  clearOutput(); 
  let p = document.createElement("p"); 
  p.id="content"; 
  p.textContent="Selected using getElementById"; 
  main.appendChild(p); 
  let el=document.getElementById("content"); 
  el.style.backgroundColor="blue"; 
  el.style.color="white"; 
  el.style.padding="10px"; 
}
function chap8Example3() { 
  clearOutput(); 
  for(let i=1;i<=2;i++){
    let div=document.createElement("div");
    div.className="box";
    div.textContent="Box "+i;
    main.appendChild(div);
  } let boxes=document.getElementsByClassName("box"); 
  for(let i=0;i<boxes.length;i++){
    boxes[i].style.border="3px dashed black";
  } 
}
function chap8Example4() { 
  clearOutput(); 
  let p1=document.createElement("p"); 
  p1.textContent="Paragraph One"; 
  main.appendChild(p1); 
  let ps=document.getElementsByTagName("p"); 
  for(let i=0;i<ps.length;i++){
    ps[i].style.fontStyle="italic"; 
    ps[i].style.margin="10px";
  } 
}
function chap8Example5() { 
  clearOutput(); 
  let p1=document.createElement("p"); 
  let p2=document.createElement("p"); 
  p1.textContent="First paragraph "; 
  p2.textContent="Second paragraph "; 
  main.appendChild(p1); 
  main.appendChild(p2); 
  let first=document.querySelector("p"); 
  first.style.backgroundColor="gray"; 
  first.style.fontSize="22px"; 
}
function chap8Example6() { 
  clearOutput(); 
  for(let i=1;i<=3;i++){
    let p=document.createElement("p"); 
    p.textContent="Paragraph "+i; 
    main.appendChild(p);
  } 
  let all=document.querySelectorAll("p"); 
  all.forEach(p=>{p.style.backgroundColor="#dc1414ff"; 
    p.style.padding="5px";}); 
  }
function chap8Example7() { 
  clearOutput(); 
  let p1=document.createElement("p"); 
  p1.innerText="Text set using innerText"; 
  main.appendChild(p1); 
  let p2=document.createElement("p"); 
  p2.textContent="Text set using textContent"; 
  main.appendChild(p2); 
}
function chap8Example8() { 
  clearOutput(); 
  let a=document.createElement("a"); 
  a.textContent="Go to linkedin.com"; 
  a.href="https://www.linkedin.com/feed/"; 
  a.setAttribute("class","my-link"); 
  a.style.display="block"; 
  a.style.textDecoration="none"; 
  main.appendChild(a); 
}
function chap8Example9to11() {
  clearOutput();
  const box=document.createElement("div"); 
  main.appendChild(box);
  const list=document.createElement("ol"); 
  list.id="myList";
  const topics=[
    { title:"HTML Basics", desc:"HTML waa luuqadda lagu dhiso qaab-dhismeedka website-ka."},
    { title:"CSS Styling", desc:"CSS waxaa lagu qurxiyaa website-ka, sida colors, layout iyo fonts."},
    { title:"JavaScript Programming", desc:"JavaScript wuxuu ka dhigaa website-ka mid firfircoon."}
  ];
  topics.forEach(topic=>{
    const li=document.createElement("li"); 
    li.textContent=topic.title; 
    li.style.fontWeight="bold"; 
    li.style.cursor="pointer";
    const p=document.createElement("p"); 
    p.textContent=topic.desc; 
    p.style.display="none"; 
    p.style.marginLeft="20px";
    li.onclick=()=>{ 
      p.style.display=p.style.display==="none"?"block":"none"; 
    };
    list.appendChild(li); 
    list.appendChild(p);
  });
  box.appendChild(list);

  const btnContainer=document.createElement("div"); 
  btnContainer.setAttribute(
  "style",
  "margin-top:20px; display:flex; gap:10px; justify-content:center;"); 
  box.appendChild(btnContainer);

  const removeBtn=document.createElement("button"); 
  removeBtn.textContent="Remove First Item"; 
  removeBtn.onclick=()=>{ 
    if(list.children.length>=2){ 
      list.removeChild(list.children[0]); 
      list.removeChild(list.children[0]); 
    } 
  }; 
  btnContainer.appendChild(removeBtn);
  const replaceBtn=document.createElement("button"); 
  replaceBtn.textContent="Replace First Item"; 
  replaceBtn.onclick=()=>{ 
    if(list.children.length>=2){ 
      const newLi=document.createElement("li"); 
      newLi.textContent="Replaced Topic"; 
      newLi.style.fontWeight="bold"; 
      newLi.style.cursor="pointer"; 
      const newP=document.createElement("p"); 
      newP.textContent="This is a replaced description."; 
      newP.style.display="none"; 
      newP.style.marginLeft="20px"; 
      newLi.onclick=()=>{
      newP.style.display=newP.style.display==="none"?"block":"none"; 
      }; 
      list.replaceChild(newLi,list.children[0]); 
      list.replaceChild(newP,list.children[1]); 
    } 
  }; 
  btnContainer.appendChild(replaceBtn);
  const insertBtn=document.createElement("button"); 
  insertBtn.textContent="Insert New Item at Start"; 
  insertBtn.onclick=()=>{ 
    const newLi=document.createElement("li"); 
    newLi.textContent="Inserted Topic"; 
    newLi.style.fontWeight="bold"; 
    newLi.style.cursor="pointer"; 
    const newP=document.createElement("p"); 
    newP.textContent="Description for inserted topic."; 
    newP.style.display="none"; 
    newP.style.marginLeft="20px"; 
    newLi.onclick=()=>{ 
      newP.style.display=newP.style.display==="none"?"block":"none"; 
    }; 
    list.insertBefore(newLi,list.firstChild); 
    list.insertBefore(newP,newLi.nextSibling); 
  }; 
  btnContainer.appendChild(insertBtn);
}

const chapter8Examples=[
  { name:"Example 1: createElement + appendChild", fn: chap8Example1 },
  { name:"Example 2: getElementById", fn: chap8Example2 },
  { name:"Example 3: getElementsByClassName", fn: chap8Example3 },
  { name:"Example 4: getElementsByTagName", fn: chap8Example4 },
  { name:"Example 5: querySelector", fn: chap8Example5 },
  { name:"Example 6: querySelectorAll", fn: chap8Example6 },
  { name:"Example 7: innerText / textContent", fn: chap8Example7 },
  { name:"Example 8: setAttribute", fn: chap8Example8 },
  { name:"Example 9-11: Interactive List", fn: chap8Example9to11 }
];


// Chapter 9 Examples Functions

function chap9Example1() { 
  clearOutput(); 
  const button = document.createElement("button"); 
  button.textContent = "Click me!"; 
  button.addEventListener("click",()=>alert("Button clicked!")); 
  main.appendChild(button); 
}

function chap9Example2() { 
  clearOutput(); 
  const button = document.createElement("button"); 
  button.textContent = "Click me"; 
  button.onclick=()=>alert("Button clicked!"); 
  main.appendChild(button); 
}

function chap9Example3() { 
  clearOutput(); 
  const box=document.createElement("div"); 
  box.textContent="Hover over me"; 
  box.setAttribute(
  "style",
  "width:110px;height:110px;background:black;color:white;display:flex;justify-content:center;align-items:center;"); 
  box.addEventListener("mouseover",()=>box.style.backgroundColor="green"); 
  box.addEventListener("mouseout",()=>box.style.backgroundColor="blue"); 
  main.appendChild(box); 
}

function chap9Example4() { 
  clearOutput(); 
  const input=document.createElement("input"); 
  const div=document.createElement("div"); 
  div.style="white-space:pre-line;margin-top:10px;"; 
  input.addEventListener("keydown", e=>div.innerText=`keydown: ${e.key}`); 
  input.addEventListener("keypress", e=>div.innerText+=`\nkeypress: ${e.key}`); 
  input.addEventListener("keyup", e=>div.innerText+=`\nkeyup: ${e.key}`); 
  main.appendChild(input); 
  main.appendChild(div); 
}

function chap9Example5() { 
  clearOutput(); 
  const style=document.createElement("style"); 
  style.textContent=".focused{color:green;}.blurred{color:red;}"; 
  document.head.appendChild(style); 
  const input=document.createElement("input"); 
  const div=document.createElement("div"); 
  input.addEventListener("focus", ()=>{ 
    div.textContent="Element focused!"; 
    div.className="focused"; 
  }); 
  input.addEventListener("blur", ()=>{ 
    div.textContent="Element blurred!"; 
    div.className="blurred"; 
  }); 
  main.appendChild(input); 
  main.appendChild(div); 
}

function chap9Example6() { 
  clearOutput(); 
  const style=document.createElement("style"); 
  style.textContent=".valid{color:green;}.invalid{color:red;}"; 
  document.head.appendChild(style); 
  const form=document.createElement("form"); 
  const input=document.createElement("input"); 
  const btn=document.createElement("button"); 
  const div=document.createElement("div"); 
  btn.textContent="Submit"; 
  btn.type="submit"; 
  input.addEventListener("input", ()=>{ 
    if(input.value!==""){
      div.textContent="Input changed!"; 
      div.className="valid";
    } 
    else {div.textContent="Input empty!"; 
      div.className="invalid";
    } 
  }); 
  form.addEventListener("submit", e=>{ 
    e.preventDefault(); 
    div.textContent="Form submitted!"; 
    div.className="valid"; 
  }); 
  form.appendChild(input); 
  form.appendChild(btn); 
  main.appendChild(form); 
  main.appendChild(div); 
}

function chap9Example7() { 
  clearOutput(); 
  const style=document.createElement("style"); 
  style.textContent="li{display:inline-block;margin:5px;padding:5px;background:#eee;cursor:pointer;}li:hover{background:#ddd;}"; 
  document.head.appendChild(style); 
  const ul=document.createElement("ul"); 
  for(let i=1;i<=4;i++){ 
    const li=document.createElement("li"); 
    li.textContent=`Item ${i}`; 
    ul.appendChild(li); 
  } 
  ul.addEventListener("click", e=>{ 
    if(e.target.tagName==="LI"){ alert("Clicked on: "+e.target.innerText); } 
  }); 
  main.appendChild(ul); 
}

// Chapter 9 Examples Array
const chapter9Examples = [
  { name: "Example 1 Button Click Alert", fn: chap9Example1 },
  { name: "Example 2 Button Click (onclick)", fn: chap9Example2 },
  { name: "Example 3 Hover Box", fn: chap9Example3 },
  { name: "Example 4 Input Key Events", fn: chap9Example4 },
  { name: "Example 5 Focus & Blur Events", fn: chap9Example5 },
  { name: "Example 6 Form Input Validation", fn: chap9Example6 },
  { name: "Example 7 Clickable List Items", fn: chap9Example7 }
];




function showService() {
  main.innerHTML="";
  const section=document.createElement("section");
  section.setAttribute(
  "style",
  "max-width:600px;width:90%;margin:30px auto;background:#fff;padding:25px;border-radius:8px;box-shadow:0 0 10px rgba(0,0,0,0.1);text-align:center;");
  const title=document.createElement("h2"); 
  title.textContent="My Services"; 
  title.style.color="#190064";

  const chapters=["Chapter 7 DOM & JS Basics","Chapter 8 Structured Data","Chapter 9 Events & Interactions"];
  const ul=document.createElement("ul"); 
  ul.setAttribute(
  "style",
  "list-style:none;padding:0;margin-top:15px;");

  chapters.forEach(chap=>{
    const li=document.createElement("li"); 
    li.textContent=chap;
    li.setAttribute(
  "style",
  "padding:10px;margin:5px 0;background:#eef0f4;border-radius:5px;cursor:pointer;transition:0.3s;");
    li.onmouseenter=()=>li.style.background="#8394d7ff";
    li.onmouseleave=()=>li.style.background="#eef0f4";
    li.onclick=()=>showExamples(chap);
    ul.appendChild(li);
  });

  section.append(title,ul);
  main.appendChild(section);
}


function showExamples(chapter){
  main.innerHTML="";
  const section=document.createElement("section");
  section.setAttribute(
  "style",
  "max-width:600px;width:90%;margin:30px auto;background:#fff;padding:25px;border-radius:8px;box-shadow:0 0 10px rgba(0,0,0,0.1);text-align:center;");
  const title=document.createElement("h2"); 
  title.textContent=chapter+" - Examples"; 
  title.style.color="#190064";
  const ul=document.createElement("ul"); 
  ul.setAttribute(
  "style",
  "list-style:none;padding:0;margin-top:15px;");

  let examples;
  if(chapter.includes("Chapter 7")) examples=chapter7Examples;
  else if(chapter.includes("Chapter 8")) examples=chapter8Examples;
  else if(chapter.includes("Chapter 9")) examples=chapter9Examples;

  examples.forEach(ex=>{
    const li=document.createElement("li"); li.textContent=ex.name;
    li.setAttribute(
  "style",
  "padding:10px;margin:5px 0;background:#eef0f4;border-radius:5px;cursor:pointer;transition:0.3s;");
    li.onmouseenter=()=>li.style.background="#d1d4e0";
    li.onmouseleave=()=>li.style.background="#eef0f4";
    li.onclick=()=>{
      ex.fn();
      const backBtn=document.createElement("button"); 
      backBtn.textContent="← Back to Examples";
      backBtn.setAttribute(
  "style",
  "margin-top:15px;padding:10px 15px;background:#190064;color:white;border:none;border-radius:5px;cursor:pointer;");
      backBtn.onclick=()=>showExamples(chapter);
      main.appendChild(backBtn);
    };
    ul.appendChild(li);
  });

  const backChapter=document.createElement("button"); 
  backChapter.textContent="← Back to Chapters";
  backChapter.setAttribute(
  "style",
  "margin-top:15px;padding:10px 15px;background:#190064;color:white;border:none;border-radius:5px;cursor:pointer;");
  backChapter.onclick=showService;

  section.append(title,ul,backChapter);
  main.appendChild(section);
}






// CONTACT PAGE 
function showContact() {
  main.innerHTML = "";
  const contactSection = document.createElement("section");
  contactSection.setAttribute(
  "style",
    "max-width:600px;width:100%;margin:30px auto;background:#fff;padding:25px;border-radius:8px;box-shadow:0 0 10px rgba(0,0,0,0.1);text-align:center; box-sizing:border-box;");

  const title = document.createElement("h2");
  title.textContent = "Contact Me";
  title.style.color = "#190064";

  const form = document.createElement("form");

  const fields = [
    { label: "Full Name", type: "text", placeholder: "Enter your name" },
    { label: "Email", type: "email", placeholder: "Enter your email" },
    { label: "Message", type: "textarea", placeholder: "Write your message" }
  ];

  fields.forEach(f => {
    const lbl = document.createElement("label");
    lbl.textContent = f.label;
    lbl.setAttribute(
  "style",
   "display:block;margin-top:10px;font-weight:bold;");

    let input;
    if (f.type === "textarea") {
      input = document.createElement("textarea");
      input.style.height = "100px";
      input.style.resize = "none";
    } else {
      input = document.createElement("input");
      input.type = f.type;
    }
    input.placeholder = f.placeholder;
    input.required = true;
    input.setAttribute(
  "style",
      "width:100%;padding:10px;margin-top:5px;border:1px solid #ccc;border-radius:5px;");

    form.append(lbl, input);
  });

  const submitBtn = document.createElement("button");
  submitBtn.textContent = "Send Message";
  submitBtn.type = "submit";
  submitBtn.setAttribute(
  "style",
    "margin-top:15px;width:100%;padding:10px;background:#190064;color:white;border:none;border-radius:5px;cursor:pointer;");
  form.appendChild(submitBtn);

  form.addEventListener("submit", e => {
    e.preventDefault();
    alert("Message sent successfully!");
    form.reset();
  });

  contactSection.append(title, form);
  main.appendChild(contactSection);
}


// ===== SHOW CONTENT FUNCTION =====
function showContent(page) {
  if (page === "Home") {
    showHome();
  } else if (page === "About") {
    showAbout();
  } else if (page === "Service") {
    showService();
  } else if (page === "Contact") {
    showContact();
  }
}




// ===== FOOTER =====
const footer=document.createElement("footer");
footer.textContent="© 2025 JavaScript Final Project";
footer.setAttribute(
  "style",
  "background:#333;color:white;text-align:center;padding:10px;margin-top:20px;"
);



// ===== APPEND =====
nav.append(navLinks, hamburger);

document.body.append(header, nav, menu, main, footer);


showContent("Home");



