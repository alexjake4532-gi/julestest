import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { Trash2, Check, Plus } from 'lucide-react';

interface Todo {
  id: string;
  text: string;
  completed: boolean;
}

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [inputValue, setInputValue] = useState('');

  const addTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim() === '') return;

    setTodos([
      ...todos,
      {
        id: uuidv4(),
        text: inputValue.trim(),
        completed: false,
      },
    ]);
    setInputValue('');
  };

  const toggleComplete = (id: string) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const activeTodos = todos.filter(todo => !todo.completed).length;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      <div className="max-w-3xl mx-auto pt-20 px-4 sm:px-6 lg:px-8">

        <header className="mb-10 text-center sm:text-left">
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Tasks
          </h1>
          <p className="mt-2 text-lg text-slate-500 font-medium">
            Stay organized, focused, and productive.
          </p>
        </header>

        <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden backdrop-blur-sm">

          <form
            onSubmit={addTodo}
            className="p-6 border-b border-slate-100 bg-white/50"
          >
            <div className="relative flex items-center">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="What needs to be done?"
                className="w-full pl-6 pr-14 py-4 bg-slate-50/50 border-2 border-slate-100 rounded-xl text-lg transition-all focus:outline-none focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 placeholder:text-slate-400 font-medium shadow-inner"
              />
              <button
                type="submit"
                disabled={!inputValue.trim()}
                className="absolute right-3 p-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:hover:bg-indigo-600 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 shadow-md shadow-indigo-600/20"
                aria-label="Add task"
              >
                <Plus size={20} strokeWidth={2.5} />
              </button>
            </div>
          </form>

          <div className="bg-white">
            {todos.length === 0 ? (
              <div className="p-12 text-center text-slate-400 flex flex-col items-center justify-center space-y-4">
                <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-2 shadow-sm border border-slate-100">
                  <Check size={28} className="text-slate-300" />
                </div>
                <p className="text-lg font-medium">Your task list is empty.</p>
                <p className="text-sm">Add a task above to get started.</p>
              </div>
            ) : (
              <ul className="divide-y divide-slate-100">
                {todos.map((todo) => (
                  <li
                    key={todo.id}
                    className={`group flex items-center justify-between p-5 hover:bg-slate-50 transition-colors ${
                      todo.completed ? 'bg-slate-50/50' : ''
                    }`}
                  >
                    <div className="flex items-center space-x-4 flex-1">
                      <button
                        onClick={() => toggleComplete(todo.id)}
                        className={`flex-shrink-0 w-6 h-6 rounded-md border-2 flex items-center justify-center transition-all ${
                          todo.completed
                            ? 'bg-indigo-500 border-indigo-500 shadow-sm shadow-indigo-500/30'
                            : 'border-slate-300 hover:border-indigo-400 bg-white'
                        }`}
                        aria-label={todo.completed ? "Mark as incomplete" : "Mark as complete"}
                      >
                        {todo.completed && <Check size={14} className="text-white" strokeWidth={3} />}
                      </button>
                      <span
                        className={`text-lg transition-all font-medium ${
                          todo.completed
                            ? 'text-slate-400 line-through'
                            : 'text-slate-700'
                        }`}
                      >
                        {todo.text}
                      </span>
                    </div>
                    <button
                      onClick={() => deleteTodo(todo.id)}
                      className="ml-4 p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all opacity-0 group-hover:opacity-100 focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
                      aria-label="Delete task"
                    >
                      <Trash2 size={18} strokeWidth={2} />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {todos.length > 0 && (
            <div className="p-4 bg-slate-50/80 border-t border-slate-100 text-sm font-medium text-slate-500 flex justify-between items-center">
              <span>
                {activeTodos} {activeTodos === 1 ? 'task' : 'tasks'} remaining
              </span>
              <div className="flex space-x-4 text-xs font-semibold tracking-wider text-slate-400 uppercase">
                 <span>Total: {todos.length}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
