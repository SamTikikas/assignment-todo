import Todo from "./Todo.js";
import { IdGenerator } from "../utils/IdGenerator.js";
import { Validator } from "../utils/Validator.js";

export default class TodoModel {
  constructor(storageService) {
    this.storageService = storageService;
    this.todos = this.storageService.load() || [];
  }

  getTodos() {
    return [...this.todos];
  }

  addTodo(text) {
    Validator.validateTodoText(text);

    const todo = new Todo(IdGenerator.generate(), text);

    this.todos.push(todo);
    this._commit();
  }

  deleteTodo(id) {
    this.todos = this.todos.filter(todo => todo.id !== id);
    this._commit();
  }

  toggleTodo(id) {
    const todo = this.todos.find(todo => todo.id === id);

    if (!todo) {
      throw new Error("Todo not found");
    }

    todo.toggle();
    this._commit();
  }

  _commit() {
    this.storageService.save(this.todos);
  }
}
