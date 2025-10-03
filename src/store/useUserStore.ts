import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface User {
  id: number;
  name: string;
  role: string;
}

interface UserState {
  user: User | null;
  setUser: (user: User) => void;
  clearUser: () => void;
  loadUser: () => Promise<void>;
}

export const useUserStore = create<UserState>((set) => ({
  user: null,
  setUser: async (user) => {
    await AsyncStorage.setItem('@user', JSON.stringify(user));
    set({ user });
  },
  clearUser: async () => {
    await AsyncStorage.removeItem('@user');
    set({ user: null });
  },
  loadUser: async () => {
    const storedUser = await AsyncStorage.getItem('@user');
    if (storedUser) {
      set({ user: JSON.parse(storedUser) });
    }
  },
}));

// Initialize with dummy data
useUserStore.getState().setUser({
  id: 1,
  name: "Nguyen Van A",
  role: "volunteer"
});
