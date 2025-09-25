export interface Todo {
  id: number;
  title: string;
  completed: boolean;
  userId: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface TodoQuery {
  userId?: string;
  _start?: string;
  _limit?: string;
  page?: string;
  pageSize?: string;
}

export interface CreateTodoRequest {
  title: string;
  completed?: boolean;
  userId?: number;
}

export interface UpdateTodoRequest extends Partial<CreateTodoRequest> {
  id?: number;
}