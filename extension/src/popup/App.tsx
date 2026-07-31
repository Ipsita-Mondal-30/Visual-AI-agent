import React, { useState, useEffect } from 'react';

interface Stats {
  totalEvents: number;
  isTracking: boolean;
}

const App: React.FC = () => {
  const [stats, setStats] = useState<Stats>({ totalEvents: 0, isTracking: false });

  useEffect(() => {
    // Load stats from storage
    chrome.storage.local.get(['totalEvents', 'isTracking'], (result) => {
      setStats({
        totalEvents: result.totalEvents || 0,
        isTracking: result.isTracking !== undefined ? result.isTracking : true,
      });
    });
  }, []);

  const toggleTracking = () => {
    const newState = !stats.isTracking;
    chrome.storage.local.set({ isTracking: newState });
    setStats((prev) => ({ ...prev, isTracking: newState }));
    
    // Notify background script
    chrome.runtime.sendMessage({ type: 'TOGGLE_TRACKING', enabled: newState });
  };

  return (
    <div className="p-6 bg-dark-100 min-h-[500px]">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white mb-2">Visual AI Agent</h1>
        <p className="text-gray-400 text-sm">Browser Activity Monitor</p>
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

        {/* Privacy Note */}
        <div className="bg-dark-300 rounded-lg p-3 border border-accent-200">
          <p className="text-xs text-gray-300">
            🔒 <strong>Privacy:</strong> Passwords, credit cards, and sensitive data are never captured.
          </p>
        </div>
      </div>
    </div>
  );
};

export default App;
