const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("taskList");

let tasks=[];


addBtn.addEventListener("click",addTask);



function addTask(){

let text=input.value.trim();


if(text==="")
return;


let task={

text:text,

completed:false

};


tasks.push(task);

input.value="";


displayTasks();

}



function displayTasks(){

list.innerHTML="";


let remaining=0;


tasks.forEach((task,index)=>{


if(!task.completed)

remaining++;



let li=document.createElement("li");


if(task.completed)

li.classList.add("completed");



li.innerHTML=`

<span onclick="completeTask(${index})">

${task.text}

</span>


<button onclick="deleteTask(${index})">

Delete

</button>

`;



list.appendChild(li);


});



document.getElementById("count").innerHTML=remaining;



document.getElementById("empty").style.display=

tasks.length ? "none":"block";


}



function completeTask(index){

tasks[index].completed=!tasks[index].completed;

displayTasks();

}



function deleteTask(index){

tasks.splice(index,1);

displayTasks();

}



function clearCompleted(){

tasks = tasks.filter(task=>!task.completed);

displayTasks();

}



function filterTasks(type){


let all=document.querySelectorAll("#taskList li");


all.forEach((item,index)=>{


if(type==="completed")

item.style.display =
tasks[index].completed ? "flex":"none";


else if(type==="active")

item.style.display =
!tasks[index].completed ? "flex":"none";


else

item.style.display="flex";


});


}