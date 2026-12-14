document.addEventListener('DOMContentLoaded', () => {
    // Theme Toggle Logic
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const htmlElement = document.documentElement;

    // Check local storage or system preference
    if (localStorage.getItem('theme') === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        htmlElement.classList.add('dark');
        themeIcon.className = 'fa-solid fa-sun';
    }

    themeToggleBtn.addEventListener('click', () => {
        if (htmlElement.classList.contains('dark')) {
            htmlElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
            themeIcon.className = 'fa-solid fa-moon';
        } else {
            htmlElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
            themeIcon.className = 'fa-solid fa-sun';
        }
    });

    // Task Manager Logic
    const taskForm = document.getElementById('task-form');
    const taskInput = document.getElementById('task-input');
    const taskList = document.getElementById('task-list');
    const activeTasksCount = document.getElementById('active-tasks-count');

    let tasks = JSON.parse(localStorage.getItem('tasks')) || [
        { id: 1, text: 'Design new architecture blueprint', completed: false },
        { id: 2, text: 'Review pull requests for RepoForge', completed: true }
    ];

    function saveAndRender() {
        localStorage.setItem('tasks', JSON.stringify(tasks));
        renderTasks();
    }

    function renderTasks() {
        taskList.innerHTML = '';
        let activeCount = 0;

        tasks.forEach(task => {
            if (!task.completed) activeCount++;

            const li = document.createElement('li');
            li.className = 'py-3 flex items-center justify-between';
            li.innerHTML = `
                <div class="flex items-center space-x-3">
                    <input type="checkbox" ${task.completed ? 'checked' : ''} data-id="${task.id}" class="task-checkbox w-4 h-4 text-brand-600 rounded border-gray-300 focus:ring-brand-500">
                    <span class="text-sm ${task.completed ? 'line-through text-gray-400 dark:text-gray-500' : 'text-gray-700 dark:text-gray-200'}">${escapeHtml(task.text)}</span>
                </div>
                <button data-id="${task.id}" class="delete-task text-gray-400 hover:text-red-500 transition">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            `;
            taskList.appendChild(li);
        });

        activeTasksCount.textContent = activeCount;
    }

    taskForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = taskInput.value.trim();
        if (!text) return;

        const newTask = {
            id: Date.now(),
            text,
            completed: false
        };

        tasks.unshift(newTask);
        taskInput.value = '';
        saveAndRender();
    });

    taskList.addEventListener('click', (e) => {
        const id = Number(e.target.closest('button, input')?.dataset?.id);
        if (!id) return;

        if (e.target.classList.contains('task-checkbox')) {
            tasks = tasks.map(t => t.id === id ? { ...t, completed: e.target.checked } : t);
            saveAndRender();
        } else if (e.target.closest('.delete-task')) {
            tasks = tasks.filter(t => t.id !== id);
            saveAndRender();
        }
    });

    function escapeHtml(str) {
        return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
    }

    renderTasks();
});