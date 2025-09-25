import express, { Request, Response } from 'express';
import type { Todo } from '../types/todo.js';
import { memoryStore } from '../utils/memoryStore.js';
import type {
  TodoQuery,
  TodoParams,
  TodoCreateBody,
  TodoUpdateBody,
  ErrorResponse
} from '../types/express.js';

const router = express.Router();

// GET /api/todos - Get all todos with pagination and filtering
router.get('/todos', (req: Request, res: Response) => {
  const query = req.query as TodoQuery;
  const { userId, _start = '0', _limit = '10', page = '1', pageSize = '10' } = query;

  // Filter by userId if provided
  const filteredTodos = userId
    ? memoryStore.filterTodos(parseInt(userId))
    : memoryStore.getAllTodos();

  // Pagination
  const start = parseInt(_start) || (parseInt(page) - 1) * parseInt(pageSize);
  const limit = parseInt(_limit) || parseInt(pageSize);
  const paginatedTodos = memoryStore.paginateTodos(filteredTodos, start, limit);

  // Add total count header (like JSONPlaceholder)
  res.set('X-Total-Count', filteredTodos.length.toString());
  res.json(paginatedTodos);
});

// GET /api/todos/:id - Get single todo
router.get('/todos/:id', (req: Request, res: Response) => {
  const params = req.params as TodoParams;
  const id = parseInt(params.id);
  const todo = memoryStore.getTodoById(id);

  if (!todo) {
    return res.status(404).json({ error: 'Todo not found' });
  }

  res.json(todo);
});

// POST /api/todos - Create new todo
router.post('/todos', (req: Request, res: Response) => {
  const body = req.body as TodoCreateBody;
  const { title, completed = false, userId = 1 } = body;

  if (!title) {
    return res.status(400).json({ error: 'Title is required' });
  }

  const newTodo = memoryStore.createTodo({
    title,
    completed,
    userId
  });

  // Simulate network delay
  setTimeout(() => {
    res.status(201).json(newTodo);
  }, 300);
});

// PUT /api/todos/:id - Update todo
router.put('/todos/:id', (req: Request, res: Response) => {
  const params = req.params as TodoParams;
  const body = req.body as TodoUpdateBody;
  const id = parseInt(params.id);

  const updatedTodo = memoryStore.updateTodo(id, body);

  if (!updatedTodo) {
    return res.status(404).json({ error: 'Todo not found' });
  }

  res.json(updatedTodo);
});

// DELETE /api/todos/:id - Delete todo
router.delete('/todos/:id', (req: Request, res: Response) => {
  const params = req.params as TodoParams;
  const id = parseInt(params.id);
  const deletedTodo = memoryStore.deleteTodo(id);

  if (!deletedTodo) {
    return res.status(404).json({ error: 'Todo not found' });
  }

  res.json(deletedTodo);
});

export default router;