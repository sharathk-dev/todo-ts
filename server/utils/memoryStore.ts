import { Todo } from '../types/todo.js';

class MemoryStore {
  private todos: Todo[] = [
    {
      id: 1,
      title: 'Learn TypeScript',
      completed: false,
      userId: 1,
    },
    {
      id: 2,
      title: 'Build Todo App',
      completed: true,
      userId: 1,
    },
    {
      id: 3,
      title: 'Deploy Project',
      completed: false,
      userId: 2,
    },
  ];

  private nextId = 4;

  getAllTodos(): Todo[] {
    return [...this.todos];
  }

  getTodoById(id: number): Todo | undefined {
    return this.todos.find(todo => todo.id === id);
  }

  createTodo(todoData: Omit<Todo, 'id'>): Todo {
    const newTodo: Todo = {
      id: this.nextId++,
      ...todoData,
    };

    this.todos.unshift(newTodo); // Add to beginning
    return newTodo;
  }

  updateTodo(id: number, updates: Partial<Todo>): Todo | null {
    const index = this.todos.findIndex(todo => todo.id === id);
    if (index === -1) return null;

    this.todos[index] = {
      ...this.todos[index],
      ...updates,
      id, // Prevent ID from being changed
    };

    return this.todos[index];
  }

  deleteTodo(id: number): Todo | null {
    const index = this.todos.findIndex(todo => todo.id === id);
    if (index === -1) return null;

    return this.todos.splice(index, 1)[0];
  }

  filterTodos(userId?: number): Todo[] {
    if (!userId) return this.getAllTodos();
    return this.todos.filter(todo => todo.userId === userId);
  }

  paginateTodos(todos: Todo[], start: number, limit: number): Todo[] {
    return todos.slice(start, start + limit);
  }

  getCount(): number {
    return this.todos.length;
  }
}

export const memoryStore = new MemoryStore();
