import React, { useState, useEffect } from 'react';
import Settings from './components/Settings';
import Dashboard from './components/Dashboard';

interface Stats {
  totalEvents: number;
  isTracking: boolean;
  apiEnabled: boolean;
}

type View = 'home' | 'dashboard';

const App: React.FC = () => {
  const [stats, setStats] = useState<Stats>({ 
    totalEvents: 0, 
    isTracking: false, 
    apiEnabled: false 
  });
  const [showSettings, setShowSettings] = useState(false);
  const [currentView, setCurrentView] = useState<View>('home');

  useEffect(() => {
    // Load stats from storage
    chrome.storage.local.get(['totalEvents', 'isTracking', 'apiConfig'], (result) => {
      setStats({
        totalEvents: result.totalEvents || 0,
        isTracking: result.isTracking !== undefined ? result.isTracking : true,
        apiEnabled: result.apiConfig?.enabled || false,
      });
    });

    // Listen for storage changes
    const handleStorageChange = () => {
      chrome.storage.local.get(['totalEvents', 'isTracking', 'apiConfig'], (result) => {
        setStats({
          totalEvents: result.totalEvents || 0,
          isTracking: result.isTracking !== undefined ? result.isTracking : true,
          apiEnabled: result.apiConfig?.enabled || false,
        });
      });
    };

    chrome.storage.onChanged.addListener(handleStorageChange);
    return () => chrome.storage.onChanged.removeListener(handleStorageChange);
  }, []);

  const toggleTracking = () => {
    const newState = !stats.isTracking;
    chrome.storage.local.set({ isTracking: newState });
    setStats((prev) => ({ ...prev, isTracking: newState }));
    
    // Notify background script
    chrome.runtime.sendMessage({ type: 'TOGGLE_TRACKING', enabled: newState });
  };

  const captureScreenshot = () => {
    chrome.runtime.sendMessage({ type: 'CAPTURE_SCREENSHOT' });
  };

  if (currentView === 'dashboard') {
    return (
      <div className="p-6 bg-dark-100 min-h-[600px] w-[450px]">
        <div className="mb-6 flex items-center justify-between">
          <button
            onClick={() => setCurrentView('home')}
            className="flex items-center text-gray-400 hover:text-white transition-colors"
          >
            <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back
          </button>
          <h1 className="text-xl font-bold">Dashboard</h1>
          <div className="w-20" /> {/* Spacer for centering */}
        </div>
        <Dashboard />
      </div>
    );
  }

  return (
    <div className="p-6 bg-dark-100 min-h-[500px]">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white mb-2">Visual AI Agent</h1>
          <p className="text-gray-400 text-sm">Browser Activity Monitor</p>
        </div>
        <button
          onClick={() => setShowSettings(true)}
          className="p-2 hover:bg-dark-200 rounded transition-colors"
          title="Settings"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </button>
      </div>

      <div className="space-y-4">
        {/* Status Card */}
        <div className="bg-dark-200 rounded-lg p-4 border border-dark-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Status</p>
              <p className="text-lg font-semibold">
                {stats.isTracking ? (
                  <span className="text-green-400">● Active</span>
                ) : (
                  <span className="text-red-400">● Paused</span>
                )}
              </p>
            </div>
            <button
              onClick={toggleTracking}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                stats.isTracking
                  ? 'bg-red-500 hover:bg-red-600'
                  : 'bg-green-500 hover:bg-green-600'
              }`}
            >
              {stats.isTracking ? 'Pause' : 'Start'}
            </button>
          </div>
        </div>

        {/* Events Card */}
        <div className="bg-dark-200 rounded-lg p-4 border border-dark-300">
          <p className="text-gray-400 text-sm">Events Captured</p>
          <p className="text-3xl font-bold text-accent-100">{stats.totalEvents}</p>
        </div>

        {/* Backend Status */}
        <div className="bg-dark-200 rounded-lg p-4 border border-dark-300">
          <div className="flex items-center justify-between mb-2">
            <p className="text-gray-400 text-sm">Backend Connection</p>
            <span className={`text-xs px-2 py-1 rounded ${
              stats.apiEnabled ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-400'
            }`}>
              {stats.apiEnabled ? 'Connected' : 'Disabled'}
            </span>
          </div>
          <button
            onClick={captureScreenshot}
            className="w-full mt-2 px-4 py-2 bg-accent-100 hover:bg-accent-200 rounded font-medium transition-colors"
          >
            📸 Capture Screenshot
          </button>
        </div>

        {/* Info Card */}
        <div className="bg-dark-200 rounded-lg p-4 border border-dark-300">
          <h3 className="text-sm font-semibold mb-2">What's Being Tracked?</h3>
          <ul className="text-xs text-gray-400 space-y-1">
            <li>• Page visits and navigation</li>
            <li>• Mouse clicks (non-sensitive)</li>
            <li>• Scroll behavior</li>
            <li>• Keyboard activity (filtered)</li>
          </ul>
        </div>

        {/* Dashboard Link */}
        {stats.apiEnabled && (
          <button
            onClick={() => setCurrentView('dashboard')}
            className="w-full px-4 py-3 bg-dark-200 hover:bg-dark-300 rounded-lg border border-accent-100 font-medium transition-colors flex items-center justify-center"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            View Dashboard
          </button>
        )}

        {/* Privacy Note */}
        <div className="bg-dark-300 rounded-lg p-3 border border-accent-200">
          <p className="text-xs text-gray-300">
            🔒 <strong>Privacy:</strong> Passwords, credit cards, and sensitive data are never captured.
          </p>
        </div>
      </div>

      {/* Settings Modal */}
      {showSettings && <Settings onClose={() => setShowSettings(false)} />}
    </div>
  );
};

export default App;
