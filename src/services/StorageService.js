export default class StorageService {
  constructor(key = "todos") {
    this.key = key;
  }

  load() {
    const data = localStorage.getItem(this.key);

    if (!data) return [];

    try {
      return JSON.parse(data);
    } catch (error) {
      throw new Error("Failed to parse stored todos");
    }
  }

  save(todos) {
    if (!Array.isArray(todos)) {
      throw new Error("Invalid todos format");
    }

    localStorage.setItem(this.key, JSON.stringify(todos));
  }
}
