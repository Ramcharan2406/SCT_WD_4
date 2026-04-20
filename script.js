let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks(){
localStorage.setItem("tasks",JSON.stringify(tasks));
}

function renderTasks(){
const list = document.getElementById("taskList");
list.innerHTML="";

tasks.forEach((task,index)=>{
const div = document.createElement("div");
div.className="task-card";

div.innerHTML=`
<div class="task-info ${task.completed ? 'completed':''}">
<b>${task.text}</b>
<span class="task-date">${task.dateTime || ""}</span>
</div>

<div class="task-actions">
<button class="complete-btn" onclick="toggleComplete(${index})">✔</button>
<button class="edit-btn" onclick="editTask(${index})">Edit</button>
<button class="delete-btn" onclick="deleteTask(${index})">X</button>
</div>
`;

list.appendChild(div);
});
}

function addTask(){
const input=document.getElementById("taskInput");
const date=document.getElementById("dateTime");

if(input.value==="") return;

tasks.push({
text:input.value,
dateTime:date.value,
completed:false
});

input.value="";
date.value="";

saveTasks();
renderTasks();
}

function toggleComplete(i){
tasks[i].completed=!tasks[i].completed;
saveTasks();
renderTasks();
}

function deleteTask(i){
tasks.splice(i,1);
saveTasks();
renderTasks();
}

function editTask(i){
const newTask=prompt("Edit task",tasks[i].text);
if(newTask){
tasks[i].text=newTask;
saveTasks();
renderTasks();
}
}

/* ENTER KEY SUPPORT */
document.getElementById("taskInput").addEventListener("keypress",function(e){
if(e.key==="Enter"){
addTask();
}
});

document.getElementById("dateTime").addEventListener("keypress",function(e){
if(e.key==="Enter"){
addTask();
}
});

renderTasks();