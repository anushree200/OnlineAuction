import api from "@/services/api"
import type {
  AuthResponse,
  LoginCredentials,
  RegisterData,
} from "@/types";



const  authService = {
  // Login user
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    const response = await api.post<AuthResponse>("/auth/login", credentials);
    return response.data;
  },

  // Register user
  register: async (userData: RegisterData): Promise<AuthResponse> => {
    const response = await api.post<AuthResponse>("/auth/register", userData);
    return response.data;
  },

  // Logout user  
  logout: async (): Promise<boolean> => {
    await api.post("/auth/logout");
    localStorage.removeItem("authToken");
    return true;
  },
};  

export default authService




