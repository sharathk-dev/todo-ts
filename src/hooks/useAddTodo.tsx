import { useMutation, useQueryClient } from '@tanstack/react-query';
import { CACHE_TODO_KEY } from '@/constants';
import todoService, { type Todo } from '@/services/todoService';

interface Props {
  onAddTodo: () => void;
  handleError: (error: string) => void;
}
const useAddTodo = ({ onAddTodo, handleError }: Props) => {
  const queryClient = useQueryClient();
  return useMutation<Todo, Error, Todo>({
    mutationFn: (todo: Todo) => todoService.post(todo),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: CACHE_TODO_KEY });
      onAddTodo();
    },
    onError: () => handleError('Failed to add todo. Please try again.'),
  });
};

export default useAddTodo;
