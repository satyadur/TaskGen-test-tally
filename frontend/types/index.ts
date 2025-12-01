export type User = {
  _id: string;
  name: string;
  email: string;
  role: "admin" | "user";
};

export type Task = {
  _id: string;
  title: string;
  description: string;
  status: "pending" | "completed";
  createdAt: string;
  userId: string;
};

export type TasksResponse = {
  tasks: Task[];
  pagination: {
    current: number;
    pages: number;
    total: number;
  };
};

export type LoginForm = {
  email: string;
  password: string;
};

export type TaskForm = {
  title: string;
  description?: string;
};

export interface ApiError {
  response?: {
    data?: {
      message?: string;
    };
  };
  message: string;
}