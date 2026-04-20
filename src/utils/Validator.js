export class Validator {
  static validateTodoText(text) {
    if (typeof text !== "string") {
      throw new Error("Todo text must be a string");
    }

    if (text.trim().length === 0) {
      throw new Error("Todo text cannot be empty");
    }

    return true;
  }
}
