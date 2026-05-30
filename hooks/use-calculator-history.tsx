import React, { createContext, useContext, useState } from 'react';

export interface HistoryItem {
  id: string;
  equation: string;
  result: string;
  timestamp: string;
}

interface HistoryContextType {
  history: HistoryItem[];
  addHistoryItem: (equation: string, result: string) => void;
  clearHistory: () => void;
  deleteHistoryItem: (id: string) => void;
  selectedEquation: string | null;
  setSelectedEquation: (eq: string | null) => void;
}

const HistoryContext = createContext<HistoryContextType | undefined>(undefined);

export function HistoryProvider({ children }: { children: React.ReactNode }) {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [selectedEquation, setSelectedEquation] = useState<string | null>(null);

  const addHistoryItem = (equation: string, result: string) => {
    // Avoid duplicate successive additions
    if (history.length > 0 && history[0].equation === equation && history[0].result === result) {
      return;
    }
    const newItem: HistoryItem = {
      id: Math.random().toString(36).substring(2, 9),
      equation,
      result,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setHistory((prev) => [newItem, ...prev]);
  };

  const clearHistory = () => {
    setHistory([]);
  };

  const deleteHistoryItem = (id: string) => {
    setHistory((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <HistoryContext.Provider
      value={{
        history,
        addHistoryItem,
        clearHistory,
        deleteHistoryItem,
        selectedEquation,
        setSelectedEquation,
      }}
    >
      {children}
    </HistoryContext.Provider>
  );
}

export function useHistory() {
  const context = useContext(HistoryContext);
  if (!context) {
    throw new Error('useHistory must be used within a HistoryProvider');
  }
  return context;
}
