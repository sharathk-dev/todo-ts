import 'bootstrap/dist/css/bootstrap.css';
import './App.css';
import TodoList from './components/TodoList';
import TodoListPaginated from './components/TodoListPaginated';
import TodoForm from './components/TodoForm';
import { useState } from 'react';
import ToggleTodoType from './components/ToggleTodoType';

function App() {
  const [todoType, setTodoType] = useState('paginated');
  const [error, setError] = useState<string>('');
  const handleError = (error: string) => setError(error);

  return (
    <>
      <div className="container py-3">
        {error && (
          <div className="row mb-2">
            <div className="col">
              <div className="alert alert-danger">{error}</div>
            </div>
          </div>
        )}
        <div className="row mb-3">
          <div className="col">
            <TodoForm handleError={handleError} />
          </div>
        </div>
        <div className="row mb-3">
          <div className="col">
            <div className="d-grid">{<ToggleTodoType todoType={todoType} setTodoType={setTodoType} />}</div>
          </div>
        </div>
        <div className="row mb-3">
          <div className="col">
            {todoType == 'paginated' ? (
              <TodoListPaginated handleError={handleError} />
            ) : (
              <TodoList handleError={handleError} />
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
