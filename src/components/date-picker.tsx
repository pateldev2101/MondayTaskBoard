import { Calendar } from "lucide-react";
import { format, parseISO, isValid } from "date-fns";
import { Button } from "@/components/ui/button";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useState } from "react";

interface DatePickerProps {
  date?: string | null;
  onDateChange: (date: string | null) => void;
  disabled?: boolean;
}

export default function DatePicker({ date, onDateChange, disabled }: DatePickerProps) {
  const [isOpen, setIsOpen] = useState(false);

  const parsedDate = date ? tryParseDate(date) : null;

  function tryParseDate(dateString: string): Date | null {
    // Try to parse simple formats like "Aug 20", "Aug 18"
    const currentYear = new Date().getFullYear();
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
                       "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    
    const parts = dateString.trim().split(" ");
    if (parts.length === 2) {
      const monthIndex = monthNames.indexOf(parts[0]);
      const day = parseInt(parts[1]);
      
      if (monthIndex !== -1 && !isNaN(day)) {
        return new Date(currentYear, monthIndex, day);
      }
    }

    // Try ISO format
    try {
      const isoDate = parseISO(dateString);
      if (isValid(isoDate)) {
        return isoDate;
      }
    } catch {
      // ignore
    }

    // Try direct date parsing
    try {
      const directDate = new Date(dateString);
      if (isValid(directDate)) {
        return directDate;
      }
    } catch {
      // ignore
    }

    return null;
  }

  const handleDateSelect = (selectedDate: Date | undefined) => {
    if (selectedDate) {
      // Format as "MMM d" (e.g., "Aug 20")
      const formatted = format(selectedDate, "MMM d");
      onDateChange(formatted);
    } else {
      onDateChange(null);
    }
    setIsOpen(false);
  };

  const displayText = date || "Pick date";

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          disabled={disabled}
          className="text-gray-500 hover:text-gray-700 text-sm p-0 h-auto font-normal"
          data-testid="button-date-picker"
        >
          <Calendar className="w-4 h-4 mr-1" />
          {displayText}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start" data-testid="popover-date-picker">
        <CalendarComponent
          mode="single"
          selected={parsedDate || undefined}
          onSelect={handleDateSelect}
          initialFocus
        />
        {date && (
          <div className="border-t p-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleDateSelect(undefined)}
              className="w-full text-red-600 hover:text-red-700"
              data-testid="button-clear-date"
            >
              Clear date
            </Button>
          </div>
        )}
      </PopoverContent>
    </Popover>
  );
}
