export interface User {
  id: number;
  name: string;
  email: string;
  phone?: string;
  createdAt?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  total?: number;
  message?: string;
}
