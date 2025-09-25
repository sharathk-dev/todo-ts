import { useRef, useState } from 'react';
import SelectForm from './SelectForm';
import { range } from '@/utils/HelperFn';
import useAddTodo from '@/hooks/useAddTodo';

interface Props {
  handleError: (error: string) => void;
}
const TodoForm = ({ handleError }: Props) => {
  const ref = useRef<HTMLInputElement>(null);
  const onAddTodo = () => {
    if (ref.current) ref.current.value = '';
  };
  const addTodo = useAddTodo({ onAddTodo, handleError });
  const userIds = range(1, 10);
  const [selectedValue, setSelectedValue] = useState(userIds[0]);

  return (
    <form
      className="row"
      onSubmit={e => {
        e.preventDefault();
        if (ref.current && ref.current.value) {
          addTodo.mutate({
            id: 0,
            title: ref.current?.value,
            completed: false,
            userId: selectedValue,
          });
        }
      }}
    >
      <div className="col">
        <input ref={ref} type="text" className="form-control" />
      </div>
      <div className="col">
        <SelectForm
          list={userIds}
          placeholder="Select UserId"
          selectedValue={selectedValue}
          onChange={value => value && setSelectedValue(value)}
        />
      </div>
      <div className="col">
        <button className="btn btn-primary">{addTodo.isPending ? 'Adding...' : 'Add'}</button>
      </div>
    </form>
  );
};

export default TodoForm;
