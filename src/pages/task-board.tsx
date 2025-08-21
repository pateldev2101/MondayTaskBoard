import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Search, Filter, ArrowDownWideNarrow, Eye, ChevronDown, Plus, Briefcase, Home, Heart, ChevronRight, Settings, User, Users, Zap, MoreVertical } from "lucide-react";
import { type TaskGroup, type Task } from "@/types/schema";
import Sidebar from "@/components/sidebar";
import TaskGroupComponent from "@/components/task-group";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { queryClient } from "@/lib/queryClient";

export default function TaskBoard() {
  const [searchTerm, setSearchTerm] = useState("");
  const { toast } = useToast();

  const { data: taskGroups = [], isLoading: groupsLoading } = useQuery<TaskGroup[]>({
    queryKey: ["/api/task-groups"],
  });

  const { data: allTasks = [], isLoading: tasksLoading } = useQuery<Task[]>({
    queryKey: ["/api/tasks"],
  });

  const createNewGroup = async () => {
    try {
      await apiRequest("POST", "/api/task-groups", {
        title: "New Group",
        isCollapsed: false,
      });
      queryClient.invalidateQueries({ queryKey: ["/api/task-groups"] });
      toast({
        title: "Success",
        description: "New group created successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to create new group",
        variant: "destructive",
      });
    }
  };

  if (groupsLoading || tasksLoading) {
    return (
      <div className="flex h-screen">
        <div className="w-64 bg-white border-r animate-pulse">
          <div className="h-full bg-gray-100"></div>
        </div>
        <div className="flex-1 bg-monday-bg animate-pulse">
          <div className="h-full bg-gray-100"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden" style={{ backgroundColor: 'var(--monday-bg)' }}>
      <Sidebar />
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-semibold" style={{ color: 'var(--monday-text)' }} data-testid="header-title">TASK Board</h1>
              <Button 
                variant="ghost" 
                size="sm"
                className="text-gray-500 hover:text-gray-700"
                data-testid="button-expand-header"
              >
                <ChevronDown className="w-5 h-5" />
              </Button>
            </div>
            
            <div className="flex items-center space-x-4">
              <Button
                variant="outline"
                size="sm"
                className="flex items-center space-x-2"
                data-testid="button-enhance"
              >
                <Zap className="w-4 h-4" />
                <span>Enhance</span>
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                className="flex items-center space-x-2"
                data-testid="button-integrate"
              >
                <Settings className="w-4 h-4" />
                <span>Integrate</span>
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                className="flex items-center space-x-2"
                data-testid="button-automate"
              >
                <Zap className="w-4 h-4" />
                <span>Automate</span>
              </Button>
              
              <div className="flex items-center space-x-2">
                <Button
                  size="sm"
                  className="w-8 h-8 bg-gray-100 text-monday-text rounded-full p-0"
                  data-testid="button-invite"
                >
                  <span className="text-xs font-semibold">1</span>
                </Button>
                <Button
                  size="sm"
                  style={{ backgroundColor: 'var(--monday-purple)' }}
                  className="w-8 h-8 text-white rounded-full p-0"
                  data-testid="button-user-avatar"
                >
                  <span className="text-xs font-semibold">U</span>
                </Button>
              </div>
              
              <Button
                variant="ghost"
                size="sm"
                className="text-gray-500 hover:text-gray-700"
                data-testid="button-more-options"
              >
                <MoreVertical className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>

        {/* Sub Header */}
        <div className="bg-white border-b border-gray-200 px-6 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <span className="text-sm font-medium" style={{ color: 'var(--monday-text)' }} data-testid="text-main-table">Main table</span>
              <Button
                variant="ghost"
                size="sm"
                className="text-gray-500 hover:text-gray-700"
                data-testid="button-expand-table"
              >
                <ChevronDown className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="text-purple-600 hover:text-purple-700"
                data-testid="button-add-view"
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
            
            <div className="flex items-center space-x-2">
              <Button
                style={{ backgroundColor: 'var(--monday-purple)' }}
                className="text-white hover:opacity-80"
                size="sm"
                data-testid="button-new-task"
              >
                New task
              </Button>
              
              <div className="flex items-center space-x-1 border border-gray-300 rounded-md px-3 py-2">
                <Search className="w-4 h-4 text-gray-500" />
                <Input
                  placeholder="Search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="border-none p-0 h-auto text-sm focus-visible:ring-0 focus-visible:ring-offset-0"
                  data-testid="input-search"
                />
              </div>
              
              <Button
                variant="outline"
                size="sm"
                className="flex items-center space-x-2"
                data-testid="button-person-filter"
              >
                <User className="w-4 h-4" />
                <span>Person</span>
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                className="flex items-center space-x-2"
                data-testid="button-filter"
              >
                <Filter className="w-4 h-4" />
                <span>Filter</span>
                <ChevronDown className="w-4 h-4" />
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                className="flex items-center space-x-2"
                data-testid="button-sort"
              >
                <ArrowDownWideNarrow className="w-4 h-4" />
                <span>ArrowDownWideNarrow</span>
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                className="flex items-center space-x-2"
                data-testid="button-hide"
              >
                <Eye className="w-4 h-4" />
                <span>Hide</span>
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                className="flex items-center space-x-2"
                data-testid="button-group-by"
              >
                <span>Group by</span>
                <ChevronDown className="w-4 h-4" />
              </Button>
              
              <Button
                variant="ghost"
                size="sm"
                className="text-gray-500 hover:text-gray-700"
                data-testid="button-more-controls"
              >
                <MoreVertical className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Task Board */}
        <div className="flex-1 overflow-auto">
          {taskGroups.map((group) => {
            const groupTasks = allTasks.filter(task => task.groupId === group.id);
            const filteredTasks = groupTasks.filter(task =>
              searchTerm === "" || 
              task.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
              (task.description && task.description.toLowerCase().includes(searchTerm.toLowerCase()))
            );
            
            return (
              <TaskGroupComponent
                key={group.id}
                group={group}
                tasks={filteredTasks}
              />
            );
          })}

          {/* Add New Group Button */}
          <div className="bg-white mt-4 px-6 py-4">
            <Button
              onClick={createNewGroup}
              variant="ghost"
              className="flex items-center space-x-2 text-purple-600 hover:text-purple-700 font-medium"
              data-testid="button-add-group"
            >
              <Plus className="w-5 h-5" />
              <span>Add new group</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
