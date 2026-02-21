
import React, { useState } from 'react';
import { INITIAL_SETTINGS, PluginSettings } from './types';
import SettingsPanel from './components/SettingsPanel';
import Preview from './components/Preview';
import CodeExport from './components/CodeExport';

const App = () => {
  const [settings, setSettings] = useState<PluginSettings>(INITIAL_SETTINGS);
  const [isExportOpen, setIsExportOpen] = useState(false);
  const [isPreviewVisible, setIsPreviewVisible] = useState(true);
  
  // Preview Context State
  const [previewDevice, setPreviewDevice] = useState<'desktop' | 'mobile'>('desktop');
  const [previewBg, setPreviewBg] = useState<'website' | 'dark' | 'light'>('website');

  const handleRefreshPreview = () => {
    setIsPreviewVisible(false);
    setTimeout(() => setIsPreviewVisible(true), 100);
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-gray-100">
      {/* Sidebar - Settings */}
      <div className="w-1/3 min-w-[340px] max-w-[420px] h-full shadow-xl z-20 relative">
        <SettingsPanel 
          settings={settings} 
          onChange={setSettings} 
          onExport={() => setIsExportOpen(true)}
          onRefreshPreview={handleRefreshPreview}
          previewDevice={previewDevice}
          setPreviewDevice={setPreviewDevice}
          previewBg={previewBg}
          setPreviewBg={setPreviewBg}
        />
      </div>

      {/* Main Area - Preview */}
      <div className="flex-1 h-full relative bg-gray-200">
        <Preview 
          settings={settings} 
          isVisible={isPreviewVisible}
          onClose={() => setIsPreviewVisible(false)}
          previewDevice={previewDevice}
          previewBg={previewBg}
        />
      </div>

      {/* Modals */}
      <CodeExport 
        settings={settings} 
        isOpen={isExportOpen} 
        onClose={() => setIsExportOpen(false)} 
      />
    </div>
  );
};

export default App;
