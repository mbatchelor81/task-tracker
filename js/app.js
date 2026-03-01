document.addEventListener('DOMContentLoaded', function () {
    var addBtn = document.getElementById('add-btn');
    var taskInput = document.getElementById('task-input');
    var taskList = document.getElementById('task-list');

    addBtn.addEventListener('click', function () {
        var text = taskInput.value.trim();
        if (text === '') return;

        var li = document.createElement('li');
        var span = document.createElement('span');
        span.textContent = text;
        li.appendChild(span);

        var deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.className = 'delete-btn';
        deleteBtn.addEventListener('click', function () {
            taskList.removeChild(li);
        });
        li.appendChild(deleteBtn);

        taskList.appendChild(li);
        taskInput.value = '';
    });
});
