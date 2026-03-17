export class Todo {
  readonly id: string;
  readonly title: string;
  readonly completed: boolean;

  constructor(title: string, completed = false, id?: string) {
    this.id = id ?? crypto.randomUUID();
    this.title = title;
    this.completed = completed;
  }

  toggle(): Todo {
    return new Todo(this.title, !this.completed, this.id);
  }
}
