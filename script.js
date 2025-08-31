document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('task-input');
    const addBtn = document.getElementById('add-btn');
    const taskList = document.getElementById('task-list');

    // Load tasks from local storage
    loadTasks();

    // Event listener for adding a new task
    addBtn.addEventListener('click', addTask);
    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTask();
        }
    });

    // Event listener for task actions (complete and delete)
    taskList.addEventListener('click', (e) => {
        if (e.target.closest('.delete-btn')) {
            deleteTask(e.target.closest('li'));
        } else if (e.target.closest('.task-text')) {
            toggleComplete(e.target.closest('li'));
        }
    });

    function addTask() {
        const taskText = taskInput.value.trim();
        if (taskText !== '') {
            const li = createTaskElement(taskText);
            taskList.appendChild(li);
            taskInput.value = '';
            saveTasks();
        }
    }

    function createTaskElement(text, completed = false) {
        const li = document.createElement('li');
        li.className = `task-item ${completed ? 'completed' : ''}`;
        
        const taskTextSpan = document.createElement('span');
        taskTextSpan.className = 'task-text';
        taskTextSpan.textContent = text;
        li.appendChild(taskTextSpan);

        const actionsDiv = document.createElement('div');
        actionsDiv.className = 'actions';
        
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.innerHTML = '<i class="bx bx-trash"></i>';
        
        actionsDiv.appendChild(deleteBtn);
        li.appendChild(actionsDiv);
        
        return li;
    }

    function deleteTask(li) {
        li.remove();
        saveTasks();
    }

    function toggleComplete(li) {
        li.classList.toggle('completed');
        saveTasks();
    }

    function saveTasks() {
        const tasks = [];
        document.querySelectorAll('.task-item').forEach(li => {
            tasks.push({
                text: li.querySelector('.task-text').textContent,
                completed: li.classList.contains('completed')
            });
        });
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }

    function loadTasks() {
        const tasks = JSON.parse(localStorage.getItem('tasks'));
        if (tasks) {
            tasks.forEach(task => {
                const li = createTaskElement(task.text, task.completed);
                taskList.appendChild(li);
            });
        }
    }
});
