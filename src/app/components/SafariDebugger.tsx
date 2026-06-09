import { useEffect, useState } from "react";

export default function SafariDebugger() {
  const [debugInfo, setDebugInfo] = useState({
    userAgent: '',
    isSafari: false,
    isLoaded: false,
    errors: []
  });

  useEffect(() => {
    try {
      const userAgent = navigator.userAgent;
      const isSafari = /^((?!chrome|android).)*safari/i.test(userAgent);
      
      setDebugInfo(prev => ({
        ...prev,
        userAgent,
        isSafari,
        isLoaded: true
      }));
      
      console.log('🔍 Safari Debug Info:', {
        userAgent,
        isSafari,
        windowSize: { width: window.innerWidth, height: window.innerHeight },
        documentReady: document.readyState
      });
      
    } catch (error) {
      console.error('Safari debugger error:', error);
      setDebugInfo(prev => ({
        ...prev,
        errors: [...prev.errors, error.message]
      }));
    }
  }, []);

  // Only show in development or when explicitly needed
  if (process.env.NODE_ENV === 'production') {
    return null;
  }

  return (
    <div 
      style={{
        position: 'fixed',
        top: '10px',
        right: '10px',
        background: 'rgba(0,0,0,0.8)',
        color: 'white',
        padding: '10px',
        borderRadius: '5px',
        fontSize: '12px',
        zIndex: 9999,
        maxWidth: '200px'
      }}
    >
      <div>🔍 Safari Debug</div>
      <div>Loaded: {debugInfo.isLoaded ? '✅' : '❌'}</div>
      <div>Safari: {debugInfo.isSafari ? '✅' : '❌'}</div>
      {debugInfo.errors.length > 0 && (
        <div style={{ color: 'red' }}>
          Errors: {debugInfo.errors.length}
        </div>
      )}
    </div>
  );
}