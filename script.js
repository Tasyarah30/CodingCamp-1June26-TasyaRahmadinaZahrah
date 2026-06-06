// CLOCK

const clock = document.getElementById("clock");
const dateEl = document.getElementById("date");
const greeting = document.getElementById("greeting");

function updateClock() {

const now = new Date();

clock.textContent = now.toLocaleTimeString();

dateEl.textContent =
now.toLocaleDateString("en-US",{
weekday:"long",
year:"numeric",
month:"long",
day:"numeric"
});

const hour = now.getHours();

let greet = "";

if(hour < 12){
greet = "Good Morning";
}else if(hour < 18){
greet = "Good Afternoon";
}else{
greet = "Good Evening";
}

const username =
localStorage.getItem("username");

greeting.textContent =
username
? `${greet}, ${username}`
: greet;
}

setInterval(updateClock,1000);
updateClock();


// CUSTOM NAME

document
.getElementById("saveName")
.addEventListener("click",()=>{

const name =
document.getElementById("username").value;

localStorage.setItem("username",name);

updateClock();
});


// THEME

const themeBtn =
document.getElementById("themeToggle");

themeBtn.addEventListener("click",()=>{

document.body.classList.toggle("dark");

localStorage.setItem(
"theme",
document.body.classList.contains("dark")
? "dark"
: "light"
);
});

if(localStorage.getItem("theme")==="dark"){
document.body.classList.add("dark");
}


// TIMER

let timer;
let timeLeft = 1500;

const timerDisplay =
document.getElementById("timer");

function updateTimer(){

let minutes =
Math.floor(timeLeft/60);

let seconds =
timeLeft % 60;

timerDisplay.textContent =
`${String(minutes).padStart(2,"0")}:${String(seconds).padStart(2,"0")}`;
}

updateTimer();

document
.getElementById("startBtn")
.addEventListener("click",()=>{

clearInterval(timer);

timer = setInterval(()=>{

if(timeLeft>0){
timeLeft--;
updateTimer();
}

},1000);

});

document
.getElementById("stopBtn")
.addEventListener("click",()=>{

clearInterval(timer);

});

document
.getElementById("resetBtn")
.addEventListener("click",()=>{

clearInterval(timer);
timeLeft = 1500;
updateTimer();

});


// TASKS

let tasks =
JSON.parse(localStorage.getItem("tasks"))
|| [];

function saveTasks(){

localStorage.setItem(
"tasks",
JSON.stringify(tasks)
);

renderTasks();
}

function renderTasks(){

const list =
document.getElementById("taskList");

list.innerHTML="";

tasks.forEach((task,index)=>{

const li =
document.createElement("li");

li.innerHTML=`
<div>
<input type="checkbox"
${task.done ? "checked" : ""}>
<span class="${task.done ? "completed" : ""}">
${task.text}
</span>
</div>

<div>
<button class="edit">Edit</button>
<button class="delete">Delete</button>
</div>
`;

li.querySelector("input")
.addEventListener("change",()=>{

task.done=!task.done;
saveTasks();

});

li.querySelector(".edit")
.addEventListener("click",()=>{

const newText =
prompt("Edit task",task.text);

if(newText){

task.text = newText;
saveTasks();

}

});

li.querySelector(".delete")
.addEventListener("click",()=>{

tasks.splice(index,1);
saveTasks();

});

list.appendChild(li);

});

}

document
.getElementById("addTaskBtn")
.addEventListener("click",()=>{

const input =
document.getElementById("taskInput");

const text =
input.value.trim();

if(!text) return;

if(tasks.some(t =>
t.text.toLowerCase() === text.toLowerCase()
)){
alert("Task already exists!");
return;
}

tasks.push({
text,
done:false
});

input.value="";

saveTasks();

});

renderTasks();


// QUICK LINKS

let links =
JSON.parse(localStorage.getItem("links"))
|| [];

function saveLinks(){

localStorage.setItem(
"links",
JSON.stringify(links)
);

renderLinks();
}

function renderLinks(){

const container =
document.getElementById("linksContainer");

container.innerHTML="";

links.forEach((link,index)=>{

const a =
document.createElement("a");

a.href =
link.url.startsWith("http")
? link.url
: "https://" + link.url;

a.target="_blank";

a.className="link-btn";

a.innerHTML=
`${link.name} ❌`;

a.addEventListener("contextmenu",(e)=>{

e.preventDefault();

links.splice(index,1);

saveLinks();

});

container.appendChild(a);

});

}

document
.getElementById("addLinkBtn")
.addEventListener("click",()=>{

const name =
document.getElementById("linkName").value;

const url =
document.getElementById("linkUrl").value;

if(!name || !url) return;

links.push({
name,
url
});

saveLinks();

document.getElementById("linkName").value="";
document.getElementById("linkUrl").value="";

});

renderLinks();