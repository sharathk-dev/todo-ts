import useTodos from '@/hooks/useTodos';
import { useState } from 'react';
import PaginatedList from './PaginationList';
import { range } from '@/utils/HelperFn';
import SelectForm from './SelectForm';

interface Props {
  handleError: (error: string) => void;
}

const TodoListPaginated = ({ handleError }: Props) => {
  const pageSize = 10;
  const [page, setPage] = useState(1);
  const [userId, setUserId] = useState<number | undefined>();
  const { data: todos, error, isLoading } = useTodos({ userId, page, pageSize });
  const userIds = range(1, 10);

  if (isLoading) return <p color="white">Loading...</p>;

  if (error) {
    handleError(error.message);
    return;
  }

  return (
    <>
      <div className="row mb-3">
        <div className="col">
          <SelectForm
            list={userIds}
            placeholder="Select UserId"
            selectedValue={userId}
            onChange={(value?: number) => setUserId(value)}
          />
        </div>
      </div>
      <div className="row mb-3">
        <div className="col">
          <ul className="list-group">
            {todos?.map(todo => (
              <li className="list-group-item" key={todo.id}>
                {todo.title}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="row">
        <div className="col">
          <PaginatedList count={10} page={page} onPageChange={index => setPage(index)} />
        </div>
      </div>
    </>
  );
};

export default TodoListPaginated;
