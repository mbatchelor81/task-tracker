document.addEventListener('DOMContentLoaded', function () {
    var addBtn = document.getElementById('add-btn');
    var taskInput = document.getElementById('task-input');
    var taskList = document.getElementById('task-list');

    function createTaskElement(text) {
        var li = document.createElement('li');
        var span = document.createElement('span');
        span.textContent = text;
        li.appendChild(span);

        var actions = document.createElement('div');
        actions.className = 'task-actions';

        var completeBtn = document.createElement('button');
        completeBtn.textContent = 'Done';
        completeBtn.className = 'complete-btn';
        completeBtn.addEventListener('click', function () {
            li.classList.toggle('completed');
        });
        actions.appendChild(completeBtn);

        var deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.className = 'delete-btn';
        deleteBtn.addEventListener('click', function () {
            taskList.removeChild(li);
        });
        actions.appendChild(deleteBtn);

        li.appendChild(actions);
        return li;
    }

    addBtn.addEventListener('click', function () {
        var text = taskInput.value.trim();
        if (text === '') return;
        taskList.appendChild(createTaskElement(text));
        taskInput.value = '';
        taskInput.focus();
    });

    taskInput.addEventListener('keypress', function (e) {
        if (e.key === 'Enter') {
            addBtn.click();
        }
    });
});
