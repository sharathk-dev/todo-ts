import { useInfiniteQuery, type InfiniteData } from '@tanstack/react-query';
import { CACHE_TODO_KEY } from '@/constants';
import todoService, { type Todo } from '@/services/todoService';

export interface TodoInfiniteQuery {
  userId: number | undefined;
  pageSize: number;
}

const useTodos = (query: TodoInfiniteQuery) =>
  useInfiniteQuery<Todo[], Error, InfiniteData<Todo[]>, readonly unknown[], number>({
    queryKey: [...CACHE_TODO_KEY, query],
    queryFn: ({ pageParam }: { pageParam: number }) =>
      todoService.get({
        params: {
          userId: query.userId,
          _start: (pageParam - 1) * query.pageSize,
          _limit: query.pageSize,
        },
      }),
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) => {
      return lastPage.length > 0 ? allPages.length + 1 : undefined;
    },
  });

export default useTodos;
