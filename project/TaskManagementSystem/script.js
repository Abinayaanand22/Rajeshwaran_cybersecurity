// Login

function login(){

let user=document.getElementById("username").value;
let pass=document.getElementById("password").value;

if(user==="admin" && pass==="1234")
{
localStorage.setItem("login","true");
window.location="dashboard.html";
}
else
{
document.getElementById("error").innerText="Invalid Login";
}

}

function logout(){

localStorage.removeItem("login");
window.location="index.html";

}


// Task Manager

let tasks=JSON.parse(localStorage.getItem("tasks")) || [];

function addTask(){

let title=document.getElementById("taskTitle").value;
let priority=document.getElementById("priority").value;

if(title==="") return;

tasks.push({
title:title,
priority:priority,
completed:false
});

document.getElementById("taskTitle").value="";

saveTasks();
displayTasks();

}

function displayTasks(){

let list=document.getElementById("taskList");

if(!list) return;

list.innerHTML="";

tasks.forEach((task,index)=>{

let li=document.createElement("li");

li.className=task.completed?"completed":"";

li.innerHTML=`
${task.title} (${task.priority})
<div>
<button onclick="completeTask(${index})">✔</button>
<button onclick="deleteTask(${index})">✖</button>
</div>
`;

list.appendChild(li);

});

}

function completeTask(index){

tasks[index].completed=!tasks[index].completed;

saveTasks();
displayTasks();

}

function deleteTask(index){

tasks.splice(index,1);

saveTasks();
displayTasks();

}

function saveTasks(){

localStorage.setItem("tasks",JSON.stringify(tasks));

}

displayTasks();