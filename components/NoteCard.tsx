
import React, { useState } from 'react';
import { Note } from '../types';

interface NoteCardProps {
  note: Note;
  onDelete: (id: string) => void;
  onUpdate: (id: string, text: string) => void;
  isDarkMode: boolean;
}

const NoteCard: React.FC<NoteCardProps> = ({ note, onDelete, onUpdate, isDarkMode }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(note.englishText);

  const handleSave = () => {
    onUpdate(note.id, editText);
    setIsEditing(false);
  };

  const formatDate = (isoString: string) => {
    return new Date(isoString).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className={`group relative p-6 rounded-2xl border transition-all duration-300 hover:shadow-xl ${
      isDarkMode 
        ? 'bg-slate-800 border-slate-700 hover:border-indigo-500' 
        : 'bg-white border-slate-200 hover:border-indigo-300 shadow-sm'
    }`}>
      <div className="flex justify-between items-start mb-4">
        <span className={`text-xs font-bold uppercase tracking-wider px-2 py-1 rounded ${
          note.sourceLanguage === 'Tamil' 
            ? 'bg-orange-100 text-orange-700' 
            : 'bg-blue-100 text-blue-700'
        }`}>
          {note.sourceLanguage}
        </span>
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button 
            onClick={() => setIsEditing(!isEditing)}
            className={`p-1.5 rounded-md hover:bg-slate-100 dark:hover:bg-slate-700 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/>
            </svg>
          </button>
          <button 
            onClick={() => onDelete(note.id)}
            className="p-1.5 rounded-md hover:bg-red-50 text-red-500 dark:hover:bg-red-900/20"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
            </svg>
          </button>
        </div>
      </div>

      {isEditing ? (
        <div className="space-y-3">
          <textarea
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            className={`w-full p-3 rounded-lg border focus:ring-2 focus:ring-indigo-500 outline-none resize-none min-h-[120px] ${
              isDarkMode ? 'bg-slate-900 border-slate-700 text-slate-200' : 'bg-slate-50 border-slate-200 text-slate-800'
            }`}
          />
          <div className="flex justify-end gap-2">
            <button 
              onClick={() => { setIsEditing(false); setEditText(note.englishText); }}
              className={`px-3 py-1.5 rounded-md text-sm font-medium ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}
            >
              Cancel
            </button>
            <button 
              onClick={handleSave}
              className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md text-sm font-medium"
            >
              Save Changes
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <p className={`text-lg leading-relaxed font-medium ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}>
            {note.englishText}
          </p>
          <div className={`text-xs flex items-center gap-2 ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
            </svg>
            {formatDate(note.createdAt)}
          </div>
        </div>
      )}
    </div>
  );
};

export default NoteCard;
