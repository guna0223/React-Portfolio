import React, { useState, useCallback } from 'react';
import { ToastProvider } from './context/ToastContext';
import Navbar from './components/Navbar';
import CliPrompt from './components/CliPrompt';

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [externalCommand, setExternalCommand] = useState(null);

  const handleRunCommand = useCallback((cmd) => {
    setExternalCommand({ cmd, ts: Date.now() + Math.random() });
  }, []);

  const handleCommandHandled = useCallback(() => {
    setExternalCommand(null);
  }, []);

  return (
    <ToastProvider>
      <div className="term-page">
        <div className="term-frame">
          <Navbar
            activeSection={activeSection}
            onRunCommand={handleRunCommand}
          />

          <CliPrompt
            externalCommand={externalCommand}
            onCommandHandled={handleCommandHandled}
            onSectionChange={setActiveSection}
          />
        </div>
      </div>
    </ToastProvider>
  );
}

export default App;
