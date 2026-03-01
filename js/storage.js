var TaskStorage = (function () {
    var STORAGE_KEY = 'tasktracker_tasks';

    function load() {
        var data = localStorage.getItem(STORAGE_KEY);
        return data ? JSON.parse(data) : [];
    }

    function save(tasks) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    }

    function addTask(text) {
        var tasks = load();
        tasks.push({ text: text, completed: false, id: Date.now() });
        save(tasks);
    }

    function removeTask(id) {
        var tasks = load().filter(function (t) { return t.id !== id; });
        save(tasks);
    }

    function toggleTask(id) {
        var tasks = load().map(function (t) {
            if (t.id === id) t.completed = !t.completed;
            return t;
        });
        save(tasks);
    }

    return { load: load, save: save, addTask: addTask, removeTask: removeTask, toggleTask: toggleTask };
})();
