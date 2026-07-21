import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Todo } from "@/types/todo";

interface TodoFormProps {
  onAdd: (todo: Omit<Todo, "id" | "completed">) => void;
  editingTodo?: Todo | null;
  onUpdate?: (todo: Todo) => void;
  onCancel?: () => void;
}

export function TodoForm({ onAdd, editingTodo, onUpdate, onCancel }: TodoFormProps) {
  const [title, setTitle] = useState(editingTodo?.title || "");
  const [description, setDescription] = useState(editingTodo?.description || "");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      alert("Title cannot be empty!");
      return;
    }

    if (editingTodo && onUpdate) {
      onUpdate({ ...editingTodo, title, description });
    } else {
      onAdd({ title, description });
    }

    setTitle("");
    setDescription("");
    onCancel?.();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label htmlFor="title">Title</Label>
        <Input
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What needs to be done?"
        />
      </div>
      <div>
        <Label htmlFor="description">Description (Optional)</Label>
        <Textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Add more details..."
        />
      </div>
      <div className="flex gap-3">
        <Button type="submit">
          {editingTodo ? "Update Todo" : "Add Todo"}
        </Button>
        {editingTodo && onCancel && (
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
}