
import { Note } from '../types';

const STORAGE_KEY = 'vocalnote_records';

export const storageService = {
  getNotes: (): Note[] => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error('Failed to load notes from storage', error);
      return [];
    }
  },

  saveNote: (note: Note): void => {
    const notes = storageService.getNotes();
    const updatedNotes = [note, ...notes];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedNotes));
  },

  updateNote: (updatedNote: Note): void => {
    const notes = storageService.getNotes();
    const updatedNotes = notes.map(n => n.id === updatedNote.id ? updatedNote : n);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedNotes));
  },

  deleteNote: (id: string): void => {
    const notes = storageService.getNotes();
    const filteredNotes = notes.filter(n => n.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filteredNotes));
  }
};
