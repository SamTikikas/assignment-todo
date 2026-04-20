export default class TodoController {
  constructor(model, view) {
    this.model = model;
    this.view = view;
  }

  init() {
    this._bindEvents();
    this._render();
  }

  _bindEvents() {
    this.view.bindAddTodo(() => this._handleAddTodo());
    this.view.bindDeleteTodo((id) => this._handleDeleteTodo(id));
    this.view.bindToggleTodo((id) => this._handleToggleTodo(id));
  }

  _handleAddTodo() {
    try {
      const text = this.view.getInputValue();

      this.model.addTodo(text);

      this.view.clearInput();
      this._render();
    } catch (error) {
      alert(error.message);
    }
  }

  _handleDeleteTodo(id) {
    this.model.deleteTodo(id);
    this._render();
  }

  _handleToggleTodo(id) {
    this.model.toggleTodo(id);
    this._render();
  }

  _render() {
    const todos = this.model.getTodos();
    this.view.renderTodos(todos);
  }
}
