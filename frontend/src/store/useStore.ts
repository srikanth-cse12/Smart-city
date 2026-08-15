import { create } from 'zustand';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'USER' | 'ADMIN';
}

interface AppState {
  user: User | null;
  themeMode: 'light' | 'dark';
  sidebarOpen: boolean;
  setUser: (user: User | null) => void;
  toggleTheme: () => void;
  toggleSidebar: () => void;
}

export const useStore = create<AppState>((set) => ({
  user: { id: '1', name: 'John Citizen', email: 'citizen@smartcity.gov', role: 'USER' }, 
  themeMode: 'light',
  sidebarOpen: true,
  setUser: (user) => set({ user }),
  toggleTheme: () => set((state) => ({ themeMode: state.themeMode === 'light' ? 'dark' : 'light' })),
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
}));
