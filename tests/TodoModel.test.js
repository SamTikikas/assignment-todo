import TodoModel from "../src/models/TodoModel.js";
import StorageServiceMock from "./StorageService.mock.js";

function testTodoModel() {
  console.log("Running TodoModel Tests::");
  const storage = new StorageServiceMock();
  const model = new TodoModel(storage);

  // Test: Add
  model.addTodo("Test Todo");
  const todos = model.getTodos();

  if (todos.length === 1) {
    console.log(" Todo added successfully");
  } else {
    console.error(" Todo not added");
  }

  const id = todos[0].id;

  // Test: Toggle
  model.toggleTodo(id);
  if (model.getTodos()[0].isCompleted) {
    console.log(" Toggle works");
  } else {
    console.error(" Toggle failed");
  }

  // Test: Delete
  model.deleteTodo(id);
  if (model.getTodos().length === 0) {
    console.log(" Delete works");
  } else {
    console.error("Delete failed");
  }
}

testTodoModel();
