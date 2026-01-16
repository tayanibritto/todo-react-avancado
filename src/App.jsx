import { TodoProvider } from './contexts/TodoContext';
import TodoList from './components/TodoList';
import TodoInput from './components/TodoInput';
import Filters from './components/Filters';

const App = () => {
    return (
        <div className="mx-2 mt-5 mb-5 border border-secondary border-opacity-50 rounded-3 p-3">
            <TodoProvider>
                <div>
                    <h1 className="text-center text-success mt-5 mb-5">Aplicativo de Tarefas - To-Do List</h1>
                    <div className="border border-primary border-opacity-75 rounded-3 mb-5 shadow-sm bg-light bg-opacity-25">
                        <TodoInput />
                    </div>
                    <div className="border border-info border-opacity-75 rounded-3 mb-5 shadow-sm bg-light bg-opacity-25">
                        <Filters />
                        <TodoList />
                    </div>
                </div>
            </TodoProvider>
        </div>
    );
};

export default App
