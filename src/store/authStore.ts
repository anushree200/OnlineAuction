
// store/authStore.js - Using Zustand
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import authService from '@/services/authService'
import type { AuthState} from '@/types';










export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isLoading: false,
      
      login: async (email: string, password: string) => {
        set({ isLoading: true });
        try {
          const response = await authService.login({email, password});
          set({ 
            user: response.user, 
            token: response.token, 
            isLoading: false 
          });
          localStorage.setItem('authToken', response.token);
          return { success: true };
        } catch (error: any) {
          return { success: false, error: error.message };
        }
        finally {
            // 6. No matter what, set loading back to false
            set({ isLoading: false });
          }
      },

      logout: () => {
        localStorage.removeItem('authToken');
        set({ user: null, token: null });
      },

      isAuthenticated: () => !!get().token && !!get().user
    }),
    { name: 'auth-storage' }
  )
);