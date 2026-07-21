import { useState } from "react";
import { Todo } from "@/types/todo";
import { TodoForm } from "@/components/todo-form";
import { TodoList } from "@/components/todo-list";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);

  const addTodo = (newTodo: Omit<Todo, "id" | "completed">) => {
    const todo: Todo = {
      ...newTodo,
      id: Date.now().toString(),
      completed: false,
    };
    setTodos([...todos, todo]);
  };

  const toggleTodo = (id: string) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const startEdit = (todo: Todo) => {
    setEditingTodo(todo);
  };

  const updateTodo = (updatedTodo: Todo) => {
    setTodos(todos.map(todo =>
      todo.id === updatedTodo.id ? updatedTodo : todo
    ));
    setEditingTodo(null);
  };

  const cancelEdit = () => {
    setEditingTodo(null);
  };

  return (
    <div className="min-h-screen bg-zinc-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8 text-zinc-900">
          My Todo App
        </h1>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>
              {editingTodo ? "Edit Todo" : "Add New Todo"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <TodoForm
              onAdd={addTodo}
              editingTodo={editingTodo}
              onUpdate={updateTodo}
              onCancel={cancelEdit}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Your Todos ({todos.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <TodoList
              todos={todos}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
              onEdit={startEdit}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default App;