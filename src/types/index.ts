
export interface User {
    id: string;
    email: string;
    name: string;
  }
  export interface AuthResponse {
    user: User;
    token: string;
  }
  export interface LoginCredentials {
    email: string;
    password: string;
  }

  export interface RegisterData {
    name: string;
    email: string;
    password: string;
  }

  
export interface AuthState {
    user: User | null;
    token: string | null;
    isLoading: boolean;
    login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
    logout: () => void;
    isAuthenticated: () => boolean;
  }






  export interface ApiResponse<T = any> {
    data: T;
    status: number;
    message?: string;
  }
  
  export interface ApiError {
    status: number;
    message: string;
  }
  
  export interface AuthResponse {
    user: {
      id: string;
      email: string;
      name: string;
    };
    token: string;
  }