export default class TodoView {
    constructor() {
        this.app = this._getElement('.app-container') || this._getElement('#root');

        this.app.innerHTML = '';

        this.title = this._createElement('h1');
        this.title.textContent = 'Todo App';
        this.title.classList.add('app-title');

        this.form = this._createElement('form');
        this.form.classList.add('todo-input-section');

        this.input = this._createElement('input');
        this.input.type = 'text';
        this.input.placeholder = 'Add a new task...';
        this.input.name = 'todo';
        this.input.id = 'todo-input';

        this.submitButton = this._createElement('button');
        this.submitButton.textContent = 'Add';
        this.submitButton.id = 'add-todo-button';

        this.form.append(this.input, this.submitButton);

        this.todoList = this._createElement('ul');
        this.todoList.classList.add('todo-list');

        this.app.append(this.title, this.form, this.todoList);
    }



    _createElement(tag) {
        return document.createElement(tag);
    }

    _getElement(selector) {
        return document.querySelector(selector);
    }



    getInputValue() {
        return this.input.value.trim();
    }

    clearInput() {
        this.input.value = '';
    }

    renderTodos(todos) {
        this.todoList.innerHTML = '';

        todos.forEach(todo => {
            const li = this._createTodoItem(todo);
            this.todoList.append(li);
        });
    }

    bindAddTodo(handler) {
        this.form.addEventListener('submit', (event) => {
            event.preventDefault();
            handler();
        });
    }

    bindDeleteTodo(handler) {
        this.todoList.addEventListener('click', (event) => {
            const btn = event.target.closest('[data-delete]');
            if (!btn) return;

            handler(btn.dataset.delete);
        });
    }

    bindToggleTodo(handler) {
        this.todoList.addEventListener('change', (event) => {
            if (event.target.type === 'checkbox') {
                const id = event.target.parentElement.dataset.id;
                handler(id);
            }
        });


    }


    _createTodoItem(todo) {
        const li = this._createElement('li');
        li.classList.add('todo-item');
        li.dataset.id = todo.id;

        if (todo.isCompleted) {
            li.classList.add('completed');
        }

        const checkbox = this._createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = todo.isCompleted;
        checkbox.classList.add('todo-checkbox');

        const span = this._createElement('span');
        span.textContent = todo.text;

        const actionsDiv = this._createElement('div');
        actionsDiv.classList.add('todo-actions');

        const deleteBtn = this._createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.dataset.delete = todo.id;
        deleteBtn.classList.add('delete-btn');

        actionsDiv.append(deleteBtn);
        li.append(checkbox, span, actionsDiv);

        return li;
    }
}
