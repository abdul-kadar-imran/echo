
import React from 'react';
import NoteCard from './NoteCard';
import { Note } from '../types';

interface NotesGridProps {
  notes: Note[];
  onDelete: (id: string) => void;
  onUpdate: (id: string, text: string) => void;
  isDarkMode: boolean;
}

const NotesGrid: React.FC<NotesGridProps> = ({ notes, onDelete, onUpdate, isDarkMode }) => {
  if (notes.length === 0) {
    return (
      <div className={`flex flex-col items-center justify-center py-24 text-center ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>
        <div className="w-16 h-16 mb-4 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/>
          </svg>
        </div>
        <p className="text-xl font-medium">No notes yet</p>
        <p className="mt-2">Tap the microphone to record your first note.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {notes.map((note) => (
        <NoteCard 
          key={note.id} 
          note={note} 
          onDelete={onDelete} 
          onUpdate={onUpdate}
          isDarkMode={isDarkMode}
        />
      ))}
    </div>
  );
};

export default NotesGrid;
