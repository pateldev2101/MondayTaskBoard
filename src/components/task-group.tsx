import { useState } from "react";
import { ChevronDown, ChevronRight, Plus } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { type TaskGroup, type Task } from "@/types/schema";
import TaskRow from "@/components/task-row";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { apiRequest } from "@/lib/queryClient";
import { queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface TaskGroupProps {
  group: TaskGroup;
  tasks: Task[];
}

export default function TaskGroupComponent({ group, tasks }: TaskGroupProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(group.title);
  const { toast } = useToast();

  const updateGroupMutation = useMutation({
    mutationFn: async (updates: { title?: string; isCollapsed?: boolean }) => {
      return apiRequest("PATCH", `/api/task-groups/${group.id}`, updates);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/task-groups"] });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update group",
        variant: "destructive",
      });
    },
  });

  const createTaskMutation = useMutation({
    mutationFn: async (taskData: { name: string; groupId: string }) => {
      return apiRequest("POST", "/api/tasks", {
        ...taskData,
        status: "Not Started",
        description: "",
        assignedPersonId: null,
        assignedPersonName: null,
        assignedPersonInitials: null,
        dueDate: "",
        completed: false,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
      toast({
        title: "Success",
        description: "Task created successfully",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to create task",
        variant: "destructive",
      });
    },
  });

  const handleTitleSave = () => {
    if (title.trim() !== group.title) {
      updateGroupMutation.mutate({ title: title.trim() });
    }
    setIsEditing(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleTitleSave();
    } else if (e.key === "Escape") {
      setTitle(group.title);
      setIsEditing(false);
    }
  };

  const toggleCollapsed = () => {
    updateGroupMutation.mutate({ isCollapsed: !group.isCollapsed });
  };

  const addTask = () => {
    createTaskMutation.mutate({ name: "New Task", groupId: group.id });
  };

  const completedTasks = tasks.filter(task => task.completed).length;
  const progressPercentage = tasks.length > 0 ? (completedTasks / tasks.length) * 100 : 0;

  return (
    <div className="bg-white" data-testid={`task-group-${group.id}`}>
      {/* Group Header */}
      <div className="bg-purple-50 border-b border-purple-100 px-6 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleCollapsed}
              style={{ color: 'var(--monday-purple)' }}
              className="hover:opacity-80 p-0"
              data-testid={`button-toggle-group-${group.id}`}
            >
              {group.isCollapsed ? (
                <ChevronRight className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </Button>
            <div className="w-3 h-3 rounded" style={{ backgroundColor: 'var(--monday-purple)' }} data-testid={`group-indicator-${group.id}`}></div>
            {isEditing ? (
              <Input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                onBlur={handleTitleSave}
                onKeyDown={handleKeyPress}
                className="font-medium text-monday-purple border-monday-purple h-auto p-0 bg-transparent"
                data-testid={`input-group-title-${group.id}`}
                autoFocus
              />
            ) : (
              <span
                style={{ color: 'var(--monday-purple)' }}
                className="font-medium cursor-pointer"
                onClick={() => setIsEditing(true)}
                data-testid={`text-group-title-${group.id}`}
              >
                {group.title}
              </span>
            )}
          </div>
        </div>
      </div>

      {!group.isCollapsed && (
        <>
          {/* Table Header */}
          <div className="border-b border-gray-200 px-6 py-3 bg-gray-50">
            <div className="grid grid-cols-12 gap-4 text-sm font-medium text-monday-text-light">
              <div className="col-span-3" data-testid="header-task">Task</div>
              <div className="col-span-2" data-testid="header-person">Person</div>
              <div className="col-span-2" data-testid="header-status">Status</div>
              <div className="col-span-2" data-testid="header-date">Date</div>
              <div className="col-span-3" data-testid="header-description">Description</div>
            </div>
          </div>

          {/* Task Rows */}
          {tasks.map((task) => (
            <TaskRow key={task.id} task={task} />
          ))}

          {/* Add Task Row */}
          <div className="px-6 py-4 border-b border-gray-100">
            <Button
              onClick={addTask}
              disabled={createTaskMutation.isPending}
              variant="ghost"
              className="flex items-center space-x-2 text-gray-500 hover:text-gray-700"
              data-testid={`button-add-task-${group.id}`}
            >
              <Plus className="w-4 h-4" />
              <span className="text-sm">
                {createTaskMutation.isPending ? "Adding..." : "Add task"}
              </span>
            </Button>
          </div>

          {/* Progress Bar */}
          <div className="px-6 py-3 bg-gray-50">
            <div className="w-full bg-gray-200 rounded-full h-2" data-testid={`progress-bar-${group.id}`}>
              <div
                className="h-2 rounded-full transition-all duration-300"
                style={{ 
                  width: `${progressPercentage}%`,
                  background: 'linear-gradient(to right, var(--monday-orange), var(--monday-green), var(--monday-gray))'
                }}
                data-testid={`progress-fill-${group.id}`}
              />
            </div>
          </div>
        </>
      )}
    </div>
  );
}
