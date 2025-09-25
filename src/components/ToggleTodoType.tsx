interface Props {
  todoType: string;
  setTodoType: (todoType: string) => void;
}
const ToggleTodoType = ({ todoType, setTodoType }: Props) => {
  return (
    <>
      <div className="btn-group" role="group" aria-label="Todo type toggle">
        <input
          type="radio"
          className="btn-check"
          name="todoType"
          id="paginated"
          autoComplete="off"
          checked={todoType === 'paginated'}
          onChange={() => setTodoType('paginated')}
        />
        <label className="btn btn-outline-primary" htmlFor="paginated">
          Paginated
        </label>

        <input
          type="radio"
          className="btn-check"
          name="todoType"
          id="infinite"
          autoComplete="off"
          checked={todoType === 'infinite'}
          onChange={() => setTodoType('infinite')}
        />
        <label className="btn btn-outline-primary" htmlFor="infinite">
          Infinite
        </label>
      </div>
    </>
  );
};

export default ToggleTodoType;
