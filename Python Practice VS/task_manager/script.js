document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('task-form');
    const input = document.getElementById('task-input');
    const list = document.getElementById('task-list');
    const filterNav = document.querySelector('.filter-nav');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const darkModeToggle = document.getElementById('dark-mode-toggle');
    const body = document.body;

    let tasks = [];
    let currentFilter = 'all';

    function createTaskObject(text) {
        return { text, completed: false };
    }
    function isValidTaskText(text) {
        return text.trim().length > 0;
    }
    function renderTasks() {
        list.innerHTML = '';
        let filtered = tasks;
        if (currentFilter === 'completed') {
            filtered = tasks.filter(t => t.completed);
        } else if (currentFilter === 'pending') {
            filtered = tasks.filter(t => !t.completed);
        }
        filtered.forEach((task, idx) => {
            const li = document.createElement('li');
            li.className = 'task-item' + (task.completed ? ' completed' : '');
            li.setAttribute('tabindex', '0');
            li.setAttribute('role', 'listitem');
            li.innerHTML = `
                <span>${task.text}</span>
                <div class="task-actions">
                    <button aria-label="Mark as completed" class="complete-btn">&#10003;</button>
                    <button aria-label="Delete task" class="delete-btn">&#128465;</button>
                </div>
            `;
            li.querySelector('.complete-btn').onclick = function() {
                tasks[idx].completed = !tasks[idx].completed;
                renderTasks();
    // Dark mode toggle functionality
    darkModeToggle.addEventListener('click', function() {
        body.classList.toggle('dark-mode');
        if (body.classList.contains('dark-mode')) {
            darkModeToggle.textContent = '☀️';
            darkModeToggle.setAttribute('aria-label', 'Switch to light mode');
        } else {
            darkModeToggle.textContent = '🌙';
            darkModeToggle.setAttribute('aria-label', 'Switch to dark mode');
        }
    });
            };
            li.querySelector('.delete-btn').onclick = function() {
                tasks.splice(idx, 1);
                renderTasks();
            };
            list.appendChild(li);
        });
    }

    form.onsubmit = function(e) {
        e.preventDefault();
        const taskText = input.value.trim();
        if (taskText) {
            tasks.push(createTaskObject(taskText));
            renderTasks();
            input.value = '';
            input.focus();
        }
    };

    filterNav.addEventListener('click', function(e) {
        if (e.target.classList.contains('filter-btn')) {
            filterBtns.forEach(btn => btn.classList.remove('active'));
            e.target.classList.add('active');
            currentFilter = e.target.getAttribute('data-filter');
            renderTasks();
        }
    });

    renderTasks();
});
