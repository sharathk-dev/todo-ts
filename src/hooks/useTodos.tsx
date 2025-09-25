import { CACHE_TODO_KEY } from '@/constants';
import { useQuery } from '@tanstack/react-query';
import todoService, { type Todo } from '@/services/todoService';

export interface TodoQuery {
  userId: number | undefined;
  page: number;
  pageSize: number;
}

const useTodos = (query: TodoQuery) =>
  useQuery<Todo[], Error>({
    queryKey: [...CACHE_TODO_KEY, query],
    queryFn: () =>
      todoService.get({
        params: {
          userId: query.userId,
          _start: (query.page - 1) * query.pageSize,
          _limit: query.pageSize,
        },
      }),
  });

export default useTodos;
