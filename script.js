alert("JS Connected");

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const clearBtn = document.getElementById("clearBtn");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const searchInput = document.getElementById("searchInput");

// Load tasks on startup
loadTasks();

// Add Task button
addBtn.addEventListener("click", addTask);

// Enter key support
taskInput.addEventListener("keypress", function(event){
    if(event.key === "Enter"){
        addTask();
    }
});

// Add Task Function
function addTask(){

    const taskText = taskInput.value.trim();

    if(taskText === ""){
        alert("Please enter a task!");
        return;
    }

    createTask(taskText);

    taskInput.value = "";

    saveTasks();
    updateTaskCount();
    updateProgressBar();
    checkEmptyState();
}

// Create Task Element
function createTask(taskText){

    const li = document.createElement("li");

    li.innerHTML = `
        <span class="task-text">${taskText}</span>

        <div class="task-buttons">
            <button class="complete-btn">✓</button>
            <button class="delete-btn">Delete</button>
        </div>
    `;

    const taskSpan = li.querySelector(".task-text");

    // Click task text
    taskSpan.addEventListener("click", function(){

        taskSpan.classList.toggle("completed");

        saveTasks();
        updateProgressBar();
    });

    // Complete button
    li.querySelector(".complete-btn").addEventListener("click", function(){

        taskSpan.classList.toggle("completed");

        saveTasks();
        updateProgressBar();
    });

    // Delete button
    li.querySelector(".delete-btn").addEventListener("click", function(){

        li.remove();

        saveTasks();
        updateTaskCount();
        updateProgressBar();
        checkEmptyState();
    });

    taskList.appendChild(li);

    updateProgressBar();
}

// Clear All
clearBtn.addEventListener("click", function(){

    taskList.innerHTML = "";

    localStorage.removeItem("tasks");

    updateTaskCount();
    updateProgressBar();
    checkEmptyState();
});

// Save Tasks
function saveTasks(){

    localStorage.setItem("tasks", taskList.innerHTML);
}

// Load Tasks
function loadTasks(){

    const savedTasks = localStorage.getItem("tasks");

    if(savedTasks){

        taskList.innerHTML = savedTasks;

        restoreEvents();
    }

    updateTaskCount();
    updateProgressBar();
    checkEmptyState();
}

// Restore Events After Refresh
function restoreEvents(){

    const tasks = taskList.querySelectorAll("li");

    tasks.forEach(function(li){

        const taskSpan = li.querySelector(".task-text");

        taskSpan.addEventListener("click", function(){

            taskSpan.classList.toggle("completed");

            saveTasks();
            updateProgressBar();
        });

        li.querySelector(".complete-btn").addEventListener("click", function(){

            taskSpan.classList.toggle("completed");

            saveTasks();
            updateProgressBar();
        });

        li.querySelector(".delete-btn").addEventListener("click", function(){

            li.remove();

            saveTasks();
            updateTaskCount();
            updateProgressBar();
            checkEmptyState();
        });
    });
}

// Task Counter
function updateTaskCount(){

    const total = taskList.children.length;

    taskCount.textContent = "📋 Total Tasks: " + total;
}

// Live Clock
function updateClock(){

    const now = new Date();

    document.getElementById("clock").textContent =
        now.toLocaleTimeString();
}

setInterval(updateClock, 1000);

updateClock();

// Empty State
function checkEmptyState(){

    const emptyMessage =
        document.getElementById("emptyMessage");

    if(!emptyMessage) return;

    if(taskList.children.length === 0){
        emptyMessage.style.display = "block";
    }else{
        emptyMessage.style.display = "none";
    }
}

// Search
if(searchInput){

    searchInput.addEventListener("keyup", function(){

        const searchValue =
            searchInput.value.toLowerCase();

        const tasks =
            taskList.querySelectorAll("li");

        tasks.forEach(function(task){

            const text =
                task.textContent.toLowerCase();

            if(text.includes(searchValue)){
                task.style.display = "flex";
            }else{
                task.style.display = "none";
            }
        });
    });
}

// Daily Quote
const quotes = [
    "Small steps every day.",
    "Consistency beats intensity.",
    "Done is better than perfect.",
    "Focus on progress."
];

const quoteBox =
    document.getElementById("quoteBox");

if(quoteBox){

    const randomQuote =
        quotes[Math.floor(Math.random() * quotes.length)];

    quoteBox.textContent = randomQuote;
}

// Progress Bar
function updateProgressBar(){

    const totalTasks =
        taskList.children.length;

    const completedTasks =
        document.querySelectorAll(".task-text.completed").length;

    let progress = 0;

    if(totalTasks > 0){

        progress =
            (completedTasks / totalTasks) * 100;
    }

    const progressBar =
        document.getElementById("progressBar");

    if(progressBar){

        progressBar.style.width =
            progress + "%";
    }
}