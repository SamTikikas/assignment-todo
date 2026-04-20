import StorageService from "./src/services/StorageService.js";
import TodoModel from "./src/models/TodoModel.js";
import TodoView from "./src/views/TodoView.js";
import TodoController from "./src/controllers/TodoController.js";

function bootstrap() {
  const storageService = new StorageService();
  const model = new TodoModel(storageService);
  const view = new TodoView();
  const controller = new TodoController(model, view);

  controller.init();
}

bootstrap();
