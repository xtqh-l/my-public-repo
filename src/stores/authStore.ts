import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AuthState, User } from '../types';

// Mock user data for testing
const mockUser: User = {
  id: 'tutor-001',
  name: 'Sarah Tan',
  email: 'sarah.tan@champcodeacademy.com',
  role: 'tutor'
};

// Define store type
type AuthStore = AuthState & {
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  checkAuthStatus: () => void;
};

// Create store with persist middleware
export const useAuthStore = create(
  persist<AuthStore>(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,

      login: async (email: string, password: string) => {
        set({ isLoading: true });
        try {
          // Simulate API call delay
          await new Promise(resolve => setTimeout(resolve, 800));
          
          // Mock authentication - in real app, this would be an API call
          if (email && password) {
            set({ 
              user: mockUser, 
              isAuthenticated: true, 
              isLoading: false 
            });
          } else {
            throw new Error('Invalid credentials');
          }
        } catch (error) {
          set({ 
            user: null, 
            isAuthenticated: false, 
            isLoading: false 
          });
          throw error;
        }
      },

      logout: () => {
        set({ 
          user: null, 
          isAuthenticated: false, 
          isLoading: false 
        });
      },

      checkAuthStatus: () => {
        set({ isLoading: true });
        try {
          // In real app, this would check if token is valid
          const state = get();
          set({ 
            isAuthenticated: !!state.user, 
            isLoading: false 
          });
        } catch (error) {
          set({ 
            user: null, 
            isAuthenticated: false, 
            isLoading: false 
          });
        }
      }
    }),
    {
      name: 'auth-storage' // name of the item in localStorage
    }
  )
);
