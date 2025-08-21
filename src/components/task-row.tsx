import { useState, useEffect } from "react";
import { useMutation } from "@tanstack/react-query";
import { type Task } from "@/types/schema";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import StatusSelect from "@/components/status-select";
import PersonSelect from "@/components/person-select";
import DatePicker from "@/components/date-picker";
import { apiRequest } from "@/lib/queryClient";
import { queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface TaskRowProps {
  task: Task;
}

export default function TaskRow({ task }: TaskRowProps) {
  const [editingDescription, setEditingDescription] = useState(false);
  const [editingTaskName, setEditingTaskName] = useState(false);
  const [description, setDescription] = useState(task.description || "");
  const [taskName, setTaskName] = useState(task.name);
  const { toast } = useToast();

  // Sync local state with task prop changes
  useEffect(() => {
    setTaskName(task.name);
    setDescription(task.description || "");
  }, [task.name, task.description]);

  const updateTaskMutation = useMutation({
    mutationFn: async (updates: Partial<Task>) => {
      return apiRequest("PATCH", `/api/tasks/${task.id}`, updates);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update task",
        variant: "destructive",
      });
    },
  });

  const handleDescriptionSave = () => {
    if (description !== task.description) {
      updateTaskMutation.mutate({ description });
    }
    setEditingDescription(false);
  };

  const handleDescriptionKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleDescriptionSave();
    } else if (e.key === "Escape") {
      setDescription(task.description || "");
      setEditingDescription(false);
    }
  };

  const handleTaskNameSave = () => {
    if (taskName.trim() !== task.name && taskName.trim() !== "") {
      updateTaskMutation.mutate({ name: taskName.trim() });
    }
    setEditingTaskName(false);
  };

  const handleTaskNameKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleTaskNameSave();
    } else if (e.key === "Escape") {
      setTaskName(task.name);
      setEditingTaskName(false);
    }
  };

  const handleCheckboxChange = (checked: boolean) => {
    updateTaskMutation.mutate({ 
      completed: checked,
      status: checked ? "Done" : "Not Started"
    });
  };

  return (
    <div 
      className="border-b border-gray-100 px-6 py-4 hover:bg-gray-50 transition-colors"
      data-testid={`task-row-${task.id}`}
    >
      <div className="grid grid-cols-12 gap-4 items-center">
        {/* Task Name */}
        <div className="col-span-3">
          <div className="flex items-center space-x-3">
            <Checkbox
              checked={task.completed || false}
              onCheckedChange={handleCheckboxChange}
              className="border-gray-300 task-checkbox"
              data-testid={`checkbox-task-${task.id}`}
            />
            {editingTaskName ? (
              <Input
                value={taskName}
                onChange={(e) => setTaskName(e.target.value)}
                onBlur={handleTaskNameSave}
                onKeyDown={handleTaskNameKeyPress}
                className={`font-medium text-sm border-none focus:ring-0 focus:border-none bg-transparent p-0 ${task.completed ? 'line-through text-gray-500' : ''}`}
                style={!task.completed ? { color: 'var(--monday-text)' } : {}}
                data-testid={`input-task-name-${task.id}`}
                autoFocus
              />
            ) : (
              <span 
                className={`font-medium cursor-pointer ${task.completed ? 'line-through text-gray-500' : ''}`}
                style={!task.completed ? { color: 'var(--monday-text)' } : {}}
                onClick={() => setEditingTaskName(true)}
                data-testid={`text-task-name-${task.id}`}
              >
                {task.name}
              </span>
            )}
          </div>
        </div>

        {/* Person Assignment */}
        <div className="col-span-2">
          <PersonSelect
            task={task}
            onPersonChange={(personData) => updateTaskMutation.mutate(personData)}
            disabled={updateTaskMutation.isPending}
          />
        </div>

        {/* Status */}
        <div className="col-span-2">
          <StatusSelect
            status={task.status}
            onStatusChange={(status) => updateTaskMutation.mutate({ status })}
            disabled={updateTaskMutation.isPending}
          />
        </div>

        {/* Date */}
        <div className="col-span-2">
          <DatePicker
            date={task.dueDate}
            onDateChange={(dueDate) => updateTaskMutation.mutate({ dueDate })}
            disabled={updateTaskMutation.isPending}
          />
        </div>

        {/* Description */}
        <div className="col-span-3">
          {editingDescription ? (
            <Input
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              onBlur={handleDescriptionSave}
              onKeyDown={handleDescriptionKeyPress}
              placeholder="Add description"
              className="text-sm border-none focus:ring-0 focus:border-none bg-transparent p-0"
              data-testid={`input-task-description-${task.id}`}
              autoFocus
            />
          ) : (
            <div
              onClick={() => setEditingDescription(true)}
              className="text-sm text-gray-500 cursor-text min-h-[20px] py-1"
              data-testid={`text-task-description-${task.id}`}
            >
              {task.description || "Add description"}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
