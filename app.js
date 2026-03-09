let tasks = JSON.parse(localStorage.getItem("tasks") || []);

function saveTask(){
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask(){
    let input = document.getElementById("taskinput").value;

    if(input == ""){
        alert("Enter task");
        return;
    }

    tasks.push({
        text : input,
        completed : false
    })
    saveTask()
    renderTasks()

    document.getElementById("taskinput").value = "";
}

function renderTasks(){
    let list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach((task, index)=>{
        let li = document.createElement("li");

        if(task.completed){
            li.classList.add("completed");
        }

        li.innerHTML=`
        <input type="checkbox" ${task.completed ? "checked" : ""} onClick="toggleTask(${index})"/><span>${task.text}</span>
        <button onClick="deleteTask(${index})">Delete</button>
        `;

        list.appendChild(li);
    });

    
}
function deleteTask(index){
        tasks.splice(index, 1);
        saveTask()
        renderTasks()
    }

function toggleTask(index){
        tasks[index].completed = !tasks[index].completed;
        saveTask()
        renderTasks()
}
renderTasks()