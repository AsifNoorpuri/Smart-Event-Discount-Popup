
import React, { useState } from 'react';
import { PluginSettings } from '../types';
import { ANIMATIONS, PAGE_OPTIONS, LAYOUTS, FONTS, THEMES, SHAPES } from '../constants';
import { generateCopy } from '../services/geminiService';
import { 
  Wand2, Loader2, Code, PlayCircle, Palette, 
  Layout, Type, Smartphone, Monitor, Image as ImageIcon, Moon, Sun,
  CreditCard, Square, PanelTop, Columns
} from 'lucide-react';

interface SettingsPanelProps {
  settings: PluginSettings;
  onChange: (newSettings: PluginSettings) => void;
  onExport: () => void;
  onRefreshPreview: () => void;
  previewDevice: 'desktop' | 'mobile';
  setPreviewDevice: (d: 'desktop' | 'mobile') => void;
  previewBg: 'website' | 'dark' | 'light';
  setPreviewBg: (b: 'website' | 'dark' | 'light') => void;
}

const SettingsPanel: React.FC<SettingsPanelProps> = ({ 
  settings, onChange, onExport, onRefreshPreview,
  previewDevice, setPreviewDevice, previewBg, setPreviewBg
}) => {
  const [isGenerating, setIsGenerating] = useState(false);

  const handleChange = (key: keyof PluginSettings, value: any) => {
    onChange({ ...settings, [key]: value });
  };

  const handleAIGenerate = async () => {
    setIsGenerating(true);
    try {
      const copy = await generateCopy(settings.eventName, settings.discountPercentage);
      onChange({
        ...settings,
        headline: copy.headline,
        description: copy.description,
        buttonText: copy.buttonText,
        couponCode: copy.couponCode
      });
    } catch (e) {
      console.error("Failed to generate copy", e);
    } finally {
      setIsGenerating(false);
    }
  };

  const applyTheme = (theme: typeof THEMES[0]) => {
    onChange({
      ...settings,
      backgroundColor: theme.bg,
      textColor: theme.text,
      accentColor: theme.accent
    });
  };

  const getLayoutIcon = (type: string) => {
    switch(type) {
      case 'split': return <Columns size={18} />;
      case 'hero': return <PanelTop size={18} />;
      case 'simple': return <Square size={18} />;
      case 'banner': return <CreditCard size={18} />;
      default: return <Layout size={18} />;
    }
  };

  return (
    <div className="h-full flex flex-col bg-white border-r border-gray-200">
      <div className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-8">
        
        {/* Header Actions */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
             <h2 className="text-xl font-bold text-gray-800">Popup Builder</h2>
             <button 
              onClick={onExport}
              className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors shadow-sm"
            >
              <Code size={16} />
              Export
            </button>
          </div>

          {/* Preview Controls */}
          <div className="bg-gray-50 p-3 rounded-xl border border-gray-100 flex items-center justify-between">
            <div className="flex gap-1 bg-white p-1 rounded-lg border border-gray-200 shadow-sm">
               <button 
                 onClick={() => setPreviewDevice('desktop')}
                 className={`p-1.5 rounded ${previewDevice === 'desktop' ? 'bg-indigo-100 text-indigo-700' : 'text-gray-500 hover:text-gray-700'}`}
                 title="Desktop View"
               >
                 <Monitor size={16} />
               </button>
               <button 
                 onClick={() => setPreviewDevice('mobile')}
                 className={`p-1.5 rounded ${previewDevice === 'mobile' ? 'bg-indigo-100 text-indigo-700' : 'text-gray-500 hover:text-gray-700'}`}
                 title="Mobile View"
               >
                 <Smartphone size={16} />
               </button>
            </div>
            <div className="flex gap-1 bg-white p-1 rounded-lg border border-gray-200 shadow-sm">
               <button onClick={() => setPreviewBg('website')} className={`p-1.5 rounded ${previewBg === 'website' ? 'bg-indigo-100 text-indigo-700' : 'text-gray-500'}`}><ImageIcon size={16} /></button>
               <button onClick={() => setPreviewBg('light')} className={`p-1.5 rounded ${previewBg === 'light' ? 'bg-indigo-100 text-indigo-700' : 'text-gray-500'}`}><Sun size={16} /></button>
               <button onClick={() => setPreviewBg('dark')} className={`p-1.5 rounded ${previewBg === 'dark' ? 'bg-indigo-100 text-indigo-700' : 'text-gray-500'}`}><Moon size={16} /></button>
            </div>
            <button onClick={onRefreshPreview} className="text-indigo-600 p-1.5 hover:bg-indigo-50 rounded" title="Refresh Preview"><PlayCircle size={18} /></button>
          </div>
        </div>

        <hr className="border-gray-100" />

        {/* Layout & Shape */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-gray-900 uppercase tracking-wider">
            <Layout size={14} />
            <h3>Layout & Shape</h3>
          </div>
          
          <div className="grid gap-4">
             <div>
               <label className="block text-xs font-medium text-gray-500 mb-2">Style</label>
               <div className="grid grid-cols-2 gap-2">
                 {LAYOUTS.map(layout => (
                   <button
                    key={layout.value}
                    onClick={() => handleChange('layout', layout.value)}
                    className={`flex items-center gap-2 px-3 py-2.5 text-sm border rounded-lg transition-all ${settings.layout === layout.value ? 'border-indigo-600 bg-indigo-50 text-indigo-700 ring-1 ring-indigo-600' : 'border-gray-200 text-gray-600 hover:border-gray-300 hover:bg-gray-50'}`}
                   >
                     {getLayoutIcon(layout.value)}
                     <div className="text-left">
                       <span className="block font-medium leading-none">{layout.label}</span>
                       <span className="text-[10px] opacity-70">{layout.description}</span>
                     </div>
                   </button>
                 ))}
               </div>
             </div>

             <div>
               <label className="block text-xs font-medium text-gray-500 mb-2">Corner Shape</label>
               <div className="flex bg-gray-100 p-1 rounded-lg">
                 {SHAPES.map(shape => (
                    <button
                      key={shape.value}
                      onClick={() => handleChange('borderRadius', shape.value)}
                      className={`flex-1 text-xs py-1.5 rounded-md transition-all ${settings.borderRadius === shape.value ? 'bg-white shadow text-gray-900 font-medium' : 'text-gray-500 hover:text-gray-700'}`}
                    >
                      {shape.label}
                    </button>
                 ))}
               </div>
             </div>

             <div>
               <label className="block text-xs font-medium text-gray-500 mb-1.5">Typography</label>
               <select
                 value={settings.fontFamily}
                 onChange={(e) => handleChange('fontFamily', e.target.value)}
                 className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500"
               >
                 {FONTS.map(f => (
                   <option key={f.value} value={f.value}>{f.label}</option>
                 ))}
               </select>
             </div>
          </div>
        </section>

        {/* Appearance Section */}
        <section className="space-y-4">
           <div className="flex items-center gap-2 text-sm font-semibold text-gray-900 uppercase tracking-wider">
             <Palette size={14} />
             <h3>Theme & Colors</h3>
           </div>
           
           <div className="space-y-3">
             <label className="block text-xs font-medium text-gray-500">Presets</label>
             <div className="flex flex-wrap gap-3">
               {THEMES.map((theme) => (
                 <button
                   key={theme.name}
                   onClick={() => applyTheme(theme)}
                   className="w-8 h-8 rounded-full border-2 border-transparent hover:border-indigo-400 shadow-sm hover:scale-110 transition-all"
                   style={{ background: `linear-gradient(135deg, ${theme.bg} 50%, ${theme.accent} 50%)` }}
                   title={theme.name}
                 />
               ))}
             </div>
           </div>

           <div className="grid grid-cols-3 gap-3 pt-2">
             <div className="space-y-1">
               <label className="block text-[10px] font-medium text-gray-500">Background</label>
               <div className="h-8 flex rounded-md overflow-hidden border border-gray-300">
                  <input type="color" value={settings.backgroundColor} onChange={(e) => handleChange('backgroundColor', e.target.value)} className="w-8 h-full border-0 p-0 cursor-pointer" />
                  <input type="text" value={settings.backgroundColor} onChange={(e) => handleChange('backgroundColor', e.target.value)} className="w-full text-[10px] px-1 border-l border-gray-300" />
               </div>
             </div>
             <div className="space-y-1">
               <label className="block text-[10px] font-medium text-gray-500">Accent</label>
               <div className="h-8 flex rounded-md overflow-hidden border border-gray-300">
                  <input type="color" value={settings.accentColor} onChange={(e) => handleChange('accentColor', e.target.value)} className="w-8 h-full border-0 p-0 cursor-pointer" />
                  <input type="text" value={settings.accentColor} onChange={(e) => handleChange('accentColor', e.target.value)} className="w-full text-[10px] px-1 border-l border-gray-300" />
               </div>
             </div>
             <div className="space-y-1">
               <label className="block text-[10px] font-medium text-gray-500">Text</label>
               <div className="h-8 flex rounded-md overflow-hidden border border-gray-300">
                  <input type="color" value={settings.textColor} onChange={(e) => handleChange('textColor', e.target.value)} className="w-8 h-full border-0 p-0 cursor-pointer" />
                  <input type="text" value={settings.textColor} onChange={(e) => handleChange('textColor', e.target.value)} className="w-full text-[10px] px-1 border-l border-gray-300" />
               </div>
             </div>
           </div>
           
           <div className="flex gap-4 pt-2">
             <label className="flex items-center gap-2 cursor-pointer select-none">
                <input type="checkbox" checked={settings.glassEffect} onChange={(e) => handleChange('glassEffect', e.target.checked)} className="rounded text-indigo-600 focus:ring-indigo-500" />
                <span className="text-sm text-gray-600">Glass Effect</span>
             </label>
             <label className="flex items-center gap-2 cursor-pointer select-none">
                <input type="checkbox" checked={settings.showConfetti} onChange={(e) => handleChange('showConfetti', e.target.checked)} className="rounded text-indigo-600 focus:ring-indigo-500" />
                <span className="text-sm text-gray-600">Confetti</span>
             </label>
           </div>
        </section>

        {/* Content Section */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider">Content</h3>
            <button
              onClick={handleAIGenerate}
              disabled={isGenerating}
              className="flex items-center gap-1.5 px-2 py-1 text-xs font-medium text-indigo-600 bg-indigo-50 rounded hover:bg-indigo-100 transition-colors disabled:opacity-50"
            >
              {isGenerating ? <Loader2 size={12} className="animate-spin" /> : <Wand2 size={12} />}
              AI Writer
            </button>
          </div>

          <div className="grid gap-3">
            <input
              type="text"
              placeholder="Headline"
              value={settings.headline}
              onChange={(e) => handleChange('headline', e.target.value)}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500"
            />
            <textarea
              placeholder="Description"
              value={settings.description}
              onChange={(e) => handleChange('description', e.target.value)}
              rows={3}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500"
            />
            <div className="grid grid-cols-2 gap-3">
               <input
                type="text"
                placeholder="Button Text"
                value={settings.buttonText}
                onChange={(e) => handleChange('buttonText', e.target.value)}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md"
              />
              <input
                type="text"
                placeholder="Coupon Code"
                value={settings.couponCode}
                onChange={(e) => handleChange('couponCode', e.target.value)}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md"
              />
            </div>
            {settings.layout !== 'simple' && (
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Image URL</label>
                <input
                  type="text"
                  value={settings.imageUrl}
                  onChange={(e) => handleChange('imageUrl', e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md"
                />
              </div>
            )}
          </div>
        </section>

         <section className="space-y-4">
           <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider">Triggers</h3>
           <div className="grid gap-3">
             <div className="flex items-center justify-between bg-gray-50 p-3 rounded-lg border border-gray-100">
               <span className="text-sm text-gray-700">Enable Plugin</span>
               <div 
                 className={`w-9 h-5 flex items-center rounded-full p-1 cursor-pointer transition-colors ${settings.enabled ? 'bg-indigo-600' : 'bg-gray-300'}`}
                 onClick={() => handleChange('enabled', !settings.enabled)}
               >
                 <div className={`bg-white w-3.5 h-3.5 rounded-full shadow-md transform transition-transform ${settings.enabled ? 'translate-x-4' : 'translate-x-0'}`}></div>
               </div>
             </div>
             
             <div className="grid grid-cols-2 gap-3">
                 <div>
                    <label className="block text-[10px] font-medium text-gray-500 mb-1">Display Rule</label>
                    <select
                       value={settings.showOnPages}
                       onChange={(e) => handleChange('showOnPages', e.target.value)}
                       className="w-full px-2 py-2 text-sm border border-gray-300 rounded-md"
                    >
                       {PAGE_OPTIONS.map(opt => (
                         <option key={opt.value} value={opt.value}>{opt.label}</option>
                       ))}
                    </select>
                 </div>
                 <div>
                    <label className="block text-[10px] font-medium text-gray-500 mb-1">Delay (sec)</label>
                    <input 
                      type="number"
                      value={settings.delay}
                      onChange={(e) => handleChange('delay', Number(e.target.value))}
                      className="w-full px-2 py-2 text-sm border border-gray-300 rounded-md"
                    />
                 </div>
             </div>
             
             <label className="flex items-center gap-2 cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={settings.exitIntent}
                  onChange={(e) => handleChange('exitIntent', e.target.checked)}
                  className="rounded text-indigo-600"
                />
                <span className="text-sm text-gray-600">Trigger on Exit Intent</span>
             </label>
           </div>
         </section>

      </div>
      
      {/* Branding Footer */}
      <div className="p-4 border-t border-gray-200 bg-gray-50 text-center">
         <p className="text-xs text-gray-400 font-medium">
           Plugin Created by <span className="text-indigo-600 font-bold">Asif Noorpuri</span>
         </p>
      </div>
    </div>
  );
};

export default SettingsPanel;
