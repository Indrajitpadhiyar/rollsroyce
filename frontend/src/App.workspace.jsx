import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import ResizablePanel from './components/ResizablePanel';
import AIPanel from './components/AIPanel';
import EditorPanel from './components/EditorPanel';
import NotesPanel from './components/NotesPanel';
import PathSelector from './components/PathSelector';
import HomeDashboard from './components/HomeDashboard';
import { useWorkspaceStore } from './store/workspaceStore';

export default function App() {
  const { 
    activeView, 
    loadWorkspaceData, 
    saveWorkspaceData, 
    selectedPath 
  } = useWorkspaceStore();

  // Load backend configuration and data on initial render
  useEffect(() => {
    if (selectedPath) {
      loadWorkspaceData();
    }
  }, [selectedPath, loadWorkspaceData]);

  // Global Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = async (e) => {
      // Ctrl + S: Save workspace files and notes
      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        console.log('Global Save Shortcut Triggered');
        if (selectedPath) {
          await saveWorkspaceData();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedPath, saveWorkspaceData]);

  // Render Layouts based on routing
  if (activeView === 'path_select') {
    return <PathSelector />;
  }

  if (activeView === 'dashboard') {
    return (
      <div className="h-screen w-screen overflow-hidden flex flex-col bg-[#0A0A0A] text-white">
        <Navbar />
        <HomeDashboard />
      </div>
    );
  }

  return (
    <div className="h-screen w-screen overflow-hidden flex flex-col bg-[#0A0A0A] text-white">
      {/* Top Navbar */}
      <Navbar />

      {/* Main Resizable Workspace Grid */}
      <ResizablePanel>
        {/* Panel 1: AI Assistant */}
        <AIPanel />

        {/* Panel 2: Code Editor */}
        <EditorPanel />

        {/* Panel 3: Notes Workspace */}
        <NotesPanel />
      </ResizablePanel>
    </div>
  );
}
