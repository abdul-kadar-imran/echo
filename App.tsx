
import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import Recorder from './components/Recorder';
import NotesGrid from './components/NotesGrid';
import { Note, Language } from './types';
import { storageService } from './services/storageService';
import { geminiService } from './services/geminiService';

const App: React.FC = () => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setNotes(storageService.getNotes());
    const savedTheme = localStorage.getItem('vocalnote_theme');
    if (savedTheme === 'dark') setIsDarkMode(true);
  }, []);

  const toggleTheme = () => {
    const newTheme = !isDarkMode;
    setIsDarkMode(newTheme);
    localStorage.setItem('vocalnote_theme', newTheme ? 'dark' : 'light');
  };

  const handleAudioCaptured = async (audioBlob: Blob) => {
    setIsProcessing(true);
    setError(null);

    try {
      const reader = new FileReader();
      reader.readAsDataURL(audioBlob);
      reader.onloadend = async () => {
        const base64data = (reader.result as string).split(',')[1];
        
        try {
          const result = await geminiService.processAudio(base64data, audioBlob.type);
          
          // Validation: If no text was transcribed (silence/noise), don't create a card.
          if (!result.text || result.text.trim() === "") {
            setError("No speech detected. Please speak clearly into the microphone.");
            setIsProcessing(false);
            return;
          }

          const newNote: Note = {
            id: crypto.randomUUID(),
            englishText: result.text,
            sourceLanguage: (result.detectedLanguage as Language) || 'Auto',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          };

          storageService.saveNote(newNote);
          setNotes(prev => [newNote, ...prev]);
        } catch (err: any) {
          setError(err.message || 'An error occurred during translation');
        } finally {
          setIsProcessing(false);
        }
      };
    } catch (err) {
      setError('Could not read audio file');
      setIsProcessing(false);
    }
  };

  const handleDeleteNote = (id: string) => {
    storageService.deleteNote(id);
    setNotes(prev => prev.filter(n => n.id !== id));
  };

  const handleUpdateNote = (id: string, newText: string) => {
    const note = notes.find(n => n.id === id);
    if (!note) return;

    const updatedNote = { ...note, englishText: newText, updatedAt: new Date().toISOString() };
    storageService.updateNote(updatedNote);
    setNotes(prev => prev.map(n => n.id === id ? updatedNote : n));
  };

  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-slate-900 text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
      <Header isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
      
      <main className="max-w-6xl mx-auto px-4 pt-24 pb-32">
        <div className="mb-8 flex flex-col items-center justify-center text-center">
          <h1 className="text-4xl font-black mb-2 tracking-tight">Your Echo</h1>
          <p className="text-slate-500 max-w-lg text-lg">
            Speak in Tamil or English. Let AI echo your thoughts into perfect English notes.
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg flex items-center justify-between shadow-sm animate-in fade-in slide-in-from-top-2">
            <span>{error}</span>
            <button onClick={() => setError(null)} className="ml-4 font-bold text-xl leading-none">&times;</button>
          </div>
        )}

        <NotesGrid 
          notes={notes} 
          onDelete={handleDeleteNote} 
          onUpdate={handleUpdateNote}
          isDarkMode={isDarkMode}
        />
      </main>

      <Recorder 
        onAudioCaptured={handleAudioCaptured} 
        isProcessing={isProcessing} 
        isDarkMode={isDarkMode}
      />
    </div>
  );
};

export default App;
