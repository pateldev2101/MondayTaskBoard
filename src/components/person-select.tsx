import { Plus, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { type Task } from "@/types/schema";

interface PersonSelectProps {
  task: Task;
  onPersonChange: (personData: { 
    assignedPersonId: string | null; 
    assignedPersonName: string | null;
    assignedPersonInitials: string | null;
  }) => void;
  disabled?: boolean;
}

const mockPeople = [
  { id: "user-1", name: "User One", initials: "UO" },
  { id: "user-2", name: "John Doe", initials: "JD" },
  { id: "user-3", name: "Jane Smith", initials: "JS" },
  { id: "user-4", name: "Mike Johnson", initials: "MJ" },
];

export default function PersonSelect({ task, onPersonChange, disabled }: PersonSelectProps) {
  const handlePersonSelect = (person: typeof mockPeople[0]) => {
    onPersonChange({
      assignedPersonId: person.id,
      assignedPersonName: person.name,
      assignedPersonInitials: person.initials,
    });
  };

  const handleUnassign = () => {
    onPersonChange({
      assignedPersonId: null,
      assignedPersonName: null,
      assignedPersonInitials: null,
    });
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          disabled={disabled}
          className="w-8 h-8 rounded-full p-0 hover:opacity-80 transition-opacity"
          data-testid={`button-person-${task.id}`}
        >
          {task.assignedPersonInitials ? (
            <div className="w-8 h-8 text-white rounded-full flex items-center justify-center text-sm font-medium" style={{ backgroundColor: 'var(--monday-purple)' }}>
              <span data-testid={`text-person-initials-${task.id}`}>{task.assignedPersonInitials}</span>
            </div>
          ) : (
            <div className="w-8 h-8 bg-gray-200 text-gray-500 rounded-full flex items-center justify-center hover:bg-gray-300 transition-colors">
              <Plus className="w-4 h-4" />
            </div>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" data-testid="dropdown-person-options">
        {task.assignedPersonId && (
          <>
            <DropdownMenuItem
              onClick={handleUnassign}
              className="cursor-pointer text-red-600"
              data-testid="person-option-unassign"
            >
              <User className="w-4 h-4 mr-2" />
              Unassign
            </DropdownMenuItem>
            <div className="border-t my-1" />
          </>
        )}
        {mockPeople.map((person) => (
          <DropdownMenuItem
            key={person.id}
            onClick={() => handlePersonSelect(person)}
            className="cursor-pointer"
            data-testid={`person-option-${person.id}`}
          >
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 text-white rounded-full flex items-center justify-center text-xs font-medium" style={{ backgroundColor: 'var(--monday-purple)' }}>
                {person.initials}
              </div>
              <span>{person.name}</span>
            </div>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
