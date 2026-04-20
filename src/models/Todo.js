export default class Todo {
  constructor(id, text, isCompleted = false) {
    this.id = id;
    this.text = text;
    this.isCompleted = isCompleted;
  }

  toggle() {
    this.isCompleted = !this.isCompleted;
  }
}
