import { create } from 'zustand';
import { BoardElement } from '@/shared/types';

interface ElementState {
  elements: BoardElement[];
  isLoading: boolean;
  error: string | null;
  selectedElementId: number | null;
  
  setElements: (elements: BoardElement[]) => void;
  addElement: (element: BoardElement) => void;
  updateElement: (elementId: string | number, updates: Partial<BoardElement>) => void;
  removeElement: (elementId: string | number) => void;
  setSelectedElement: (elementId: number | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  clearElements: () => void;
}

export const useElementStore = create<ElementState>((set) => ({
  elements: [],
  isLoading: false,
  error: null,
  selectedElementId: null,
  
  setElements: (elements) => set({ elements, isLoading: false, error: null }),
  
  addElement: (element) => set((state) => ({
    elements: [...state.elements, element],
  })),
  
  updateElement: (elementId: string | number, updates) => set((state) => ({
    elements: state.elements.map((element) =>
      element.id === Number(elementId) ? { ...element, ...updates } : element
    ),
  })),
  
  removeElement: (elementId: string | number) => set((state) => ({
    elements: state.elements.filter((element) => element.id !== Number(elementId)),
    selectedElementId: state.selectedElementId === Number(elementId) ? null : state.selectedElementId,
  })),
  
  setSelectedElement: (elementId) => set({ selectedElementId: elementId }),
  
  setLoading: (loading) => set({ isLoading: loading }),
  
  setError: (error) => set({ error, isLoading: false }),
  
  clearElements: () => set({ 
    elements: [], 
    isLoading: false, 
    error: null, 
    selectedElementId: null 
  }),
}));

