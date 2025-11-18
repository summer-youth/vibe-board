import { create } from 'zustand';
import { Board } from '@/shared/types';

interface BoardState {
  boards: Board[];
  isLoading: boolean;
  error: string | null;
  setBoards: (boards: Board[]) => void;
  addBoard: (board: Board) => void;
  updateBoard: (boardId: string | number, updates: Partial<Board>) => void;
  removeBoard: (boardId: string | number) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  clearBoards: () => void;
}

export const useBoardStore = create<BoardState>((set) => ({
  boards: [],
  isLoading: false,
  error: null,
  
  setBoards: (boards) => set({ boards, isLoading: false, error: null }),
  
  addBoard: (board) => set((state) => ({ 
    boards: [board, ...state.boards] 
  })),
  
  updateBoard: (boardId: string | number, updates) => set((state) => ({
    boards: state.boards.map((board) =>
      board.id === Number(boardId) ? { ...board, ...updates } : board
    ),
  })),
  
  removeBoard: (boardId: string | number) => set((state) => ({
    boards: state.boards.filter((board) => board.id !== Number(boardId)),
  })),
  
  setLoading: (loading) => set({ isLoading: loading }),
  
  setError: (error) => set({ error, isLoading: false }),
  
  clearBoards: () => set({ boards: [], isLoading: false, error: null }),
}));

