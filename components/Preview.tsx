
import React from 'react';
import { PluginSettings } from '../types';
import { X, Copy } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface PreviewProps {
  settings: PluginSettings;
  isVisible: boolean;
  onClose: () => void;
  previewDevice: 'desktop' | 'mobile';
  previewBg: 'website' | 'dark' | 'light';
}

const getAnimationVariants = (type: string) => {
  switch (type) {
    case 'fade': return { hidden: { opacity: 0 }, visible: { opacity: 1 } };
    case 'slide-up': return { hidden: { y: 100, opacity: 0 }, visible: { y: 0, opacity: 1 } };
    case 'slide-down': return { hidden: { y: -100, opacity: 0 }, visible: { y: 0, opacity: 1 } };
    case 'bounce': return { hidden: { scale: 0.3, opacity: 0 }, visible: { scale: 1, opacity: 1, transition: { type: 'spring', bounce: 0.5 } } };
    case 'zoom':
    default: return { hidden: { scale: 0.8, opacity: 0 }, visible: { scale: 1, opacity: 1 } };
  }
};

const Preview: React.FC<PreviewProps> = ({ settings, isVisible, onClose, previewDevice, previewBg }) => {
  
  React.useEffect(() => {
    const link = document.createElement('link');
    link.href = `https://fonts.googleapis.com/css2?family=${settings.fontFamily.replace(' ', '+')}:wght@400;600;700&display=swap`;
    link.rel = 'stylesheet';
    document.head.appendChild(link);
    return () => {
      document.head.removeChild(link);
    };
  }, [settings.fontFamily]);

  const getBgStyle = () => {
      if (previewBg === 'dark') return { backgroundColor: '#111827' };
      if (previewBg === 'light') return { backgroundColor: '#f9fafb' };
      return { 
          backgroundImage: "url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80')",
          backgroundSize: 'cover',
          backgroundPosition: 'center'
      };
  };

  const overlayStyle = {
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    backdropFilter: 'blur(2px)',
  };

  const isBanner = settings.layout === 'banner';
  
  // Container styling
  const containerStyle: React.CSSProperties = {
    backgroundColor: settings.glassEffect ? `${settings.backgroundColor}E6` : settings.backgroundColor,
    color: settings.textColor,
    borderRadius: isBanner ? '0' : `${settings.borderRadius}px`,
    backdropFilter: settings.glassEffect ? 'blur(16px)' : 'none',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
    fontFamily: `'${settings.fontFamily}', sans-serif`,
  };

  const buttonStyle: React.CSSProperties = {
    backgroundColor: settings.accentColor,
    color: '#ffffff',
  };

  const isSplit = settings.layout === 'split';
  const isHero = settings.layout === 'hero';
  const isSimple = settings.layout === 'simple';

  // Determine width based on layout & device
  let widthClass = 'w-full max-w-md';
  if (previewDevice === 'mobile') {
      widthClass = 'w-[320px]';
  } else {
      if (isSplit) widthClass = 'w-full max-w-3xl';
      if (isBanner) widthClass = 'w-full max-w-none'; // Banner spans full width
  }

  // Animation overrides for Banner
  const animationVariants = isBanner 
    ? { hidden: { y: 100, opacity: 0 }, visible: { y: 0, opacity: 1 } } 
    : getAnimationVariants(settings.animation);

  // Position for banner vs modal
  const positionClass = isBanner 
    ? 'absolute bottom-0 left-0 right-0 p-0 flex items-end' 
    : 'absolute inset-0 flex items-center justify-center p-4';

  return (
    <div className="w-full h-full relative flex items-center justify-center overflow-hidden transition-all duration-300" style={getBgStyle()}>
      
      {/* Simulation Website Content - Only show if using website bg */}
      {previewBg === 'website' && (
        <div className="absolute inset-0 bg-white/90">
            <div className={`mx-auto p-8 space-y-8 opacity-20 pointer-events-none select-none ${previewDevice === 'mobile' ? 'max-w-sm' : 'max-w-5xl'}`}>
                <header className="flex justify-between items-center mb-12">
                <div className="h-8 bg-black rounded w-32"></div>
                <div className="flex gap-4">
                    <div className="h-4 bg-gray-400 rounded w-16"></div>
                    {previewDevice === 'desktop' && <>
                        <div className="h-4 bg-gray-400 rounded w-16"></div>
                        <div className="h-4 bg-gray-400 rounded w-16"></div>
                    </>}
                </div>
                </header>
                <div className="h-80 bg-gray-300 rounded-xl mb-8"></div>
                <div className="space-y-4">
                <div className="h-6 bg-gray-400 rounded w-2/3"></div>
                <div className="h-4 bg-gray-300 rounded w-full"></div>
                <div className="h-4 bg-gray-300 rounded w-full"></div>
                <div className="h-4 bg-gray-300 rounded w-5/6"></div>
                </div>
            </div>
        </div>
      )}

      <AnimatePresence>
        {settings.enabled && isVisible && (
          <motion.div 
            className={`${positionClass} z-50`}
            style={isBanner ? {} : overlayStyle} // Banner typically doesn't have a full screen overlay
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              style={containerStyle}
              className={`relative overflow-hidden shadow-2xl ${widthClass} ${
                isSplit && previewDevice === 'desktop' ? 'flex flex-row' : 
                isBanner ? 'flex flex-row items-center justify-between p-4 min-h-[80px]' : 
                'flex flex-col'
              }`}
              initial="hidden"
              animate="visible"
              exit="hidden"
              variants={animationVariants}
              transition={{ duration: 0.4, type: 'spring', bounce: 0.3 }}
            >
              {/* Close Button */}
              <button 
                onClick={onClose}
                className="absolute top-2 right-2 z-20 w-8 h-8 flex items-center justify-center rounded-full bg-black/5 hover:bg-black/10 transition-colors text-current"
                style={{ color: settings.textColor }}
              >
                <X size={18} />
              </button>

              {/* Image Logic */}
              {!isSimple && !isBanner && (
                 <div className={`relative overflow-hidden ${
                    isSplit && previewDevice === 'desktop' ? 'w-5/12' : 
                    'w-full h-48'
                 }`}>
                   <img 
                     src={settings.imageUrl} 
                     alt="Event" 
                     className="w-full h-full object-cover"
                   />
                 </div>
              )}

              {/* Content Side */}
              <div className={`flex flex-col relative ${
                 isBanner ? 'w-full pr-8 flex-row items-center gap-6' :
                 isSplit && previewDevice === 'desktop' ? 'w-7/12 p-8 justify-center' : 
                 'w-full p-6 justify-center text-center'
              }`}>
                
                {/* Banner Specific Content */}
                {isBanner ? (
                   <div className={`flex flex-1 items-center justify-between ${previewDevice === 'mobile' ? 'flex-col items-start gap-4' : ''}`}>
                       <div>
                          <h3 className="text-lg font-bold leading-tight">{settings.headline}</h3>
                          <p className="text-sm opacity-80">{settings.description}</p>
                       </div>
                       <div className="flex gap-3 items-center">
                          {settings.couponCode && (
                             <div className="border border-current px-3 py-1.5 rounded border-dashed font-mono text-sm opacity-80">
                                {settings.couponCode}
                             </div>
                          )}
                          <button style={buttonStyle} className="whitespace-nowrap px-5 py-2 rounded-lg font-bold text-sm shadow-md">
                             {settings.buttonText}
                          </button>
                       </div>
                   </div>
                ) : (
                /* Modal Content */
                <>
                    <h3 className="text-2xl font-bold mb-2 leading-tight">
                    {settings.headline}
                    </h3>
                    <p className="text-sm opacity-80 mb-6">
                    {settings.description}
                    </p>

                    <div className="mb-6 flex gap-2 justify-center w-full">
                        <div className="relative group w-full max-w-[240px]">
                            <div className="absolute inset-0 bg-current opacity-5 rounded-lg"></div>
                            <div className="relative flex items-center justify-between px-4 py-3 border border-current border-opacity-10 rounded-lg">
                                <span className="font-mono font-bold tracking-wide text-lg">{settings.couponCode}</span>
                                <button className="opacity-60 hover:opacity-100"><Copy size={16} /></button>
                            </div>
                        </div>
                    </div>

                    <button 
                        style={buttonStyle}
                        className="w-full py-3 px-6 rounded-lg font-bold text-base shadow-lg hover:brightness-110 transition-all"
                    >
                    {settings.buttonText}
                    </button>
                    
                    <p className="text-[10px] opacity-50 mt-4">
                    {settings.disclaimer}
                    </p>
                </>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {settings.showConfetti && settings.enabled && isVisible && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-[60]">
           {[...Array(30)].map((_, i) => (
             <div 
               key={i}
               className="absolute w-2 h-2 rounded-sm"
               style={{
                 backgroundColor: ['#f43f5e', '#10b981', '#3b82f6', '#f59e0b', '#8b5cf6'][i % 5],
                 left: `${Math.random() * 100}%`,
                 top: '-20px',
                 animation: `fall ${2 + Math.random() * 2}s linear infinite`,
                 animationDelay: `${Math.random() * 2}s`
               }}
             ></div>
           ))}
           <style>{`
             @keyframes fall {
               0% { transform: translateY(0) rotate(0deg); opacity: 1; }
               100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
             }
           `}</style>
        </div>
      )}
    </div>
  );
};

export default Preview;
