import { effect, Injectable, signal } from '@angular/core';
import { Todo } from '../model/todo.entity';

@Injectable({
  providedIn: 'root',
})
export class TodosService {
  private staticTodos = [
    new Todo('Implementar App Mobile', false),
    new Todo('Estudar Angular Avançado', true),
    new Todo('Revisar Código do Projeto', false),
  ];
  private readonly items = signal<Array<Todo>>(this.staticTodos);

  constructor() {
    const storedTodos = localStorage.getItem('todos');
    if (storedTodos) {
      const parsedTodos = JSON.parse(storedTodos) as Array<{
        title: string;
        completed: boolean;
        id: string;
      }>;
      this.items.set(parsedTodos.map((todo) => new Todo(todo.title, todo.completed, todo.id)));
    } else {
      this.items.set(this.staticTodos);
    }

    effect(() => {
      localStorage.setItem('todos', JSON.stringify(this.items()));
    });
  }

  get todoItems() {
    return this.items.asReadonly();
  }

  addTodo(title: string): void {
    const newTodo = new Todo(title, false);
    this.items.update((todos) => [...todos, newTodo]);
  }

  removeTodo(id: string): void {
    this.items.update((todos) => todos.filter((todo) => todo.id !== id));
  }

  toggleTodoCompletion(id: string): void {
    this.items.update((todos) =>
      todos.map((todo) => (todo.id === id ? new Todo(todo.title, !todo.completed, todo.id) : todo)),
    );
  }
}
