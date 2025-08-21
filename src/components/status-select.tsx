import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface StatusSelectProps {
  status: string;
  onStatusChange: (status: string) => void;
  disabled?: boolean;
}

const statusOptions = [
  { value: "Not Started", label: "Not Started", className: "status-not-started" },
  { value: "Working on it", label: "Working on it", className: "status-working-on-it" },
  { value: "Stuck", label: "Stuck", className: "status-stuck" },
  { value: "Done", label: "Done", className: "status-done" },
];

export default function StatusSelect({ status, onStatusChange, disabled }: StatusSelectProps) {
  const currentStatus = statusOptions.find(option => option.value === status);
  
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          disabled={disabled}
          className={`px-3 py-1 text-sm font-medium hover:opacity-80 transition-opacity min-w-max h-auto rounded ${currentStatus?.className || 'status-not-started'}`}
          data-testid={`button-status-${status.toLowerCase().replace(/\s+/g, '-')}`}
        >
          {status}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" data-testid="dropdown-status-options">
        {statusOptions.map((option) => (
          <DropdownMenuItem
            key={option.value}
            onClick={() => onStatusChange(option.value)}
            className="cursor-pointer"
            data-testid={`status-option-${option.value.toLowerCase().replace(/\s+/g, '-')}`}
          >
            <div className={`px-3 py-1 text-sm font-medium rounded min-w-max ${option.className}`}>
              {option.label}
            </div>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
