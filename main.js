let tasks = [
    
];

function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}
function loadTasks() {
    const raw = localStorage.getItem('tasks');
    if (raw) tasks = JSON.parse(raw);
}

function renderTasks() {
    const taskList = document.getElementById('task-list');
    taskList.innerHTML = '';
    tasks.forEach((t, index) => {
        const li = document.createElement('li');
        li.className = t.completed ? 'completed' : '';

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = t.completed;
        checkbox.addEventListener('change', () => {
            tasks[index].completed = checkbox.checked;
            saveTasks();
            renderTasks();
        });

        const span = document.createElement('span');
        span.textContent = t.text;

        const delBtn = document.createElement('button');
        delBtn.textContent = 'Delete';
        delBtn.addEventListener('click', () => {
            tasks.splice(index, 1);
            saveTasks();
            renderTasks();
        });

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(delBtn);
        taskList.appendChild(li);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    loadTasks();
    renderTasks();

    const input = document.getElementById('task-input');
    const addBtn = document.querySelector('.input-section button');

    function addTask() {
        const val = input.value.trim();
        if (!val) return;
        tasks.push({ text: val, completed: false });
        input.value = '';
        saveTasks();
        renderTasks();
    }

    addBtn.addEventListener('click', addTask);
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') addTask(); });
});