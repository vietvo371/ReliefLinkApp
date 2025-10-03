import { create } from 'zustand';

export interface ReliefRequest {
  id: number;
  location: string;
  type: 'Food' | 'Water' | 'Medicine';
  status: 'pending' | 'in_progress' | 'completed';
  coordinates: {
    latitude: number;
    longitude: number;
  };
}

interface ReliefState {
  requests: ReliefRequest[];
  addRequest: (request: ReliefRequest) => void;
  updateRequest: (id: number, updates: Partial<ReliefRequest>) => void;
  removeRequest: (id: number) => void;
}

export const useReliefStore = create<ReliefState>((set) => ({
  requests: [
    {
      id: 1,
      location: "Da Nang",
      type: "Food",
      status: "pending",
      coordinates: {
        latitude: 16.0544,
        longitude: 108.2022
      }
    },
    {
      id: 2,
      location: "Quang Nam",
      type: "Water",
      status: "in_progress",
      coordinates: {
        latitude: 15.5394,
        longitude: 108.0191
      }
    },
    {
      id: 3,
      location: "Hue",
      type: "Medicine",
      status: "completed",
      coordinates: {
        latitude: 16.4637,
        longitude: 107.5909
      }
    }
  ],
  addRequest: (request) =>
    set((state) => ({ requests: [...state.requests, request] })),
  updateRequest: (id, updates) =>
    set((state) => ({
      requests: state.requests.map((request) =>
        request.id === id ? { ...request, ...updates } : request
      ),
    })),
  removeRequest: (id) =>
    set((state) => ({
      requests: state.requests.filter((request) => request.id !== id),
    })),
}));
