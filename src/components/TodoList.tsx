import useInfiniteTodos from '@/hooks/useInfiniteTodos';
import { range } from '@/utils/HelperFn';
import { useState } from 'react';
import SelectForm from './SelectForm';

interface Props {
  handleError: (error: string) => void;
}
const TodoList = ({ handleError }: Props) => {
  const pageSize = 10;
  const [userId, setUserId] = useState<number | undefined>();
  const {
    data: todos,
    error,
    isLoading,
    fetchNextPage,
    isFetchingNextPage,
    hasNextPage,
  } = useInfiniteTodos({
    userId,
    pageSize,
  });
  const userIds = range(1, 10);

  if (isLoading) return <p>Loading...</p>;

  if (error) {
    handleError(error.message);
  }

  return (
    <>
      <div className="row mb-3">
        <div className="col">
          <SelectForm
            list={userIds}
            placeholder={'Select UserId'}
            selectedValue={userId}
            onChange={(value?: number) => setUserId(value)}
          />
        </div>
      </div>
      <div className="row mb-3">
        <div className="col">
          <ul className="list-group">
            {todos?.pages.flat().map(todo => (
              <li className="list-group-item" key={todo.id}>
                {todo.title}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="row">
        <div className="col">
          <button
            className="btn btn-primary"
            disabled={isFetchingNextPage || !hasNextPage}
            onClick={() => fetchNextPage()}
          >
            {isFetchingNextPage ? 'Loading...' : hasNextPage ? 'Load more...' : 'No more todos'}
          </button>
        </div>
      </div>
    </>
  );
};

export default TodoList;
