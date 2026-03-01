document.addEventListener('DOMContentLoaded', function () {
    var addBtn = document.getElementById('add-btn');
    var taskInput = document.getElementById('task-input');
    var taskList = document.getElementById('task-list');

    function createTaskElement(task) {
        var li = document.createElement('li');
        li.dataset.id = task.id;
        if (task.completed) li.classList.add('completed');

        var span = document.createElement('span');
        span.textContent = task.text;
        li.appendChild(span);

        var actions = document.createElement('div');
        actions.className = 'task-actions';

        var completeBtn = document.createElement('button');
        completeBtn.textContent = task.completed ? 'Undo' : 'Done';
        completeBtn.className = 'complete-btn';
        completeBtn.addEventListener('click', function () {
            TaskStorage.toggleTask(task.id);
            renderTasks();
        });
        actions.appendChild(completeBtn);

        var deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.className = 'delete-btn';
        deleteBtn.addEventListener('click', function () {
            TaskStorage.removeTask(task.id);
            renderTasks();
        });
        actions.appendChild(deleteBtn);

        li.appendChild(actions);
        return li;
    }

    function renderTasks() {
        taskList.innerHTML = '';
        var tasks = TaskStorage.load();
        tasks.forEach(function (task) {
            taskList.appendChild(createTaskElement(task));
        });
    }

    addBtn.addEventListener('click', function () {
        var text = taskInput.value.trim();
        if (text === '') return;
        TaskStorage.addTask(text);
        taskInput.value = '';
        taskInput.focus();
        renderTasks();
    });

    taskInput.addEventListener('keypress', function (e) {
        if (e.key === 'Enter') {
            addBtn.click();
        }
    });

    renderTasks();
});
