import { Home, Briefcase, Heart, ChevronDown, MoreVertical } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Sidebar() {
  return (
    <div className="w-64 bg-white border-r border-gray-200 flex flex-col" data-testid="sidebar">
      {/* Sidebar Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded flex items-center justify-center" style={{ backgroundColor: 'var(--monday-purple)' }} data-testid="logo-monday">
            <span className="text-white text-sm font-semibold">M</span>
          </div>
          <span className="font-semibold" style={{ color: 'var(--monday-text)' }} data-testid="text-monday">monday</span>
        </div>
      </div>
      
      {/* Navigation Items */}
      <nav className="flex-1 p-4">
        <div className="space-y-2">
          <Button
            variant="ghost"
            style={{ backgroundColor: 'var(--monday-blue)', color: 'var(--monday-purple)' }}
            className="w-full justify-start space-x-3 font-medium"
            data-testid="nav-home"
          >
            <Home className="w-5 h-5" />
            <span>Home</span>
          </Button>
          
          <Button
            variant="ghost"
            className="w-full justify-start space-x-3 text-gray-500 hover:bg-gray-50"
            data-testid="nav-my-work"
          >
            <Briefcase className="w-5 h-5" />
            <span>My work</span>
          </Button>
        </div>
        
        {/* Favorites Section */}
        <div className="mt-8">
          <div className="flex items-center justify-between px-3 py-2">
            <h3 className="text-sm font-semibold text-gray-500" data-testid="text-favorites">Favorites</h3>
            <Button
              variant="ghost"
              size="sm"
              className="text-gray-500 hover:text-gray-700 p-0"
              data-testid="button-add-favorite"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"/>
              </svg>
            </Button>
          </div>
        </div>
        
        {/* Workspaces Section */}
        <div className="mt-6">
          <div className="flex items-center justify-between px-3 py-2">
            <h3 className="text-sm font-semibold text-gray-500" data-testid="text-workspaces">Workspaces</h3>
            <Button
              variant="ghost"
              size="sm"
              className="text-gray-500 hover:text-gray-700 p-0"
              data-testid="button-expand-workspaces"
            >
              <ChevronDown className="w-4 h-4" />
            </Button>
          </div>
          
          {/* Main workspace */}
          <div className="mt-2">
            <div className="flex items-center space-x-2 px-3 py-2 rounded-lg text-white" style={{ backgroundColor: 'var(--monday-purple)' }} data-testid="workspace-main">
              <div className="w-6 h-6 bg-white bg-opacity-20 rounded flex items-center justify-center">
                <span className="text-xs font-semibold" data-testid="workspace-initial">M</span>
              </div>
              <span className="text-sm font-medium flex-1" data-testid="text-main-workspace">Main workspace</span>
              <Button
                variant="ghost"
                size="sm"
                className="text-white opacity-80 hover:opacity-100 p-0"
                data-testid="button-workspace-menu"
              >
                <MoreVertical className="w-4 h-4" />
              </Button>
            </div>
            
            {/* Workspace Items */}
            <div className="ml-4 mt-2 space-y-1">
              <Button
                variant="ghost"
                className="w-full justify-start space-x-2 text-sm text-gray-500 hover:bg-gray-50 rounded px-3 py-2"
                data-testid="workspace-item-creative"
              >
                <div className="w-3 h-3 bg-red-500 rounded"></div>
                <span>Creative NYT OWN Channel</span>
              </Button>
              <Button
                variant="ghost"
                style={{ color: 'var(--monday-purple)' }}
                className="w-full justify-start space-x-2 text-sm font-medium hover:bg-gray-50 rounded px-3 py-2"
                data-testid="workspace-item-task-board"
              >
                <div className="w-3 h-3 rounded" style={{ backgroundColor: 'var(--monday-purple)' }}></div>
                <span>TASK Board</span>
              </Button>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
}
