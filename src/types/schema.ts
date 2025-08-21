// Types for the Monday.com Task Board Frontend
// Copy these types to src/types/schema.ts in your frontend project

export interface TaskGroup {
    id: string;
    title: string;
    isCollapsed: boolean | null;
    createdAt: Date | null;
}

export interface Task {
    id: string;
    name: string;
    description: string | null;
    status: string;
    assignedPersonId: string | null;
    assignedPersonName: string | null;
    assignedPersonInitials: string | null;
    dueDate: string | null;
    groupId: string;
    completed: boolean | null;
    createdAt: Date | null;
}

export interface InsertTaskGroup {
    title: string;
    isCollapsed?: boolean;
}

export interface InsertTask {
    name: string;
    description?: string;
    status?: string;
    assignedPersonId?: string | null;
    assignedPersonName?: string | null;
    assignedPersonInitials?: string | null;
    dueDate?: string | null;
    groupId: string;
    completed?: boolean;
}

export interface UpdateTask {
    name?: string;
    description?: string;
    status?: string;
    assignedPersonId?: string | null;
    assignedPersonName?: string | null;
    assignedPersonInitials?: string | null;
    dueDate?: string | null;
    groupId?: string;
    completed?: boolean;
}