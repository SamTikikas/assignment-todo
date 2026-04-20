export default class StorageServiceMock {
  constructor() {
    this.data = [];
  }

  load() {
    return this.data;
  }

  save(todos) {
    this.data = todos;
  }
}
