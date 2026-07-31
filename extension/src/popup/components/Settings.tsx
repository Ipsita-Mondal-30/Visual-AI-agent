import React, { useState, useEffect } from 'react';

interface SettingsProps {
  onClose: () => void;
}

const Settings: React.FC<SettingsProps> = ({ onClose }) => {
  const [apiUrl, setApiUrl] = useState('http://localhost:3000/api');
  const [apiEnabled, setApiEnabled] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    // Load current settings
    chrome.storage.local.get(['apiConfig'], (result) => {
      if (result.apiConfig) {
        setApiUrl(result.apiConfig.baseUrl || 'http://localhost:3000/api');
        setApiEnabled(result.apiConfig.enabled || false);
      }
    });
  }, []);

  const handleSave = () => {
    const config = {
      baseUrl: apiUrl,
      enabled: apiEnabled,
    };

    chrome.storage.local.set({ apiConfig: config });
    chrome.runtime.sendMessage({ type: 'UPDATE_API_CONFIG', config });

    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      onClose();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
      <div className="bg-dark-200 rounded-lg p-6 w-full max-w-md border border-dark-300">
        <h2 className="text-xl font-bold mb-4">Settings</h2>

        <div className="space-y-4">
          {/* API URL */}
          <div>
            <label className="block text-sm text-gray-400 mb-2">
              Backend API URL
            </label>
            <input
              type="text"
              value={apiUrl}
              onChange={(e) => setApiUrl(e.target.value)}
              className="w-full px-3 py-2 bg-dark-300 border border-dark-100 rounded text-white focus:outline-none focus:border-accent-100"
              placeholder="http://localhost:3000/api"
            />
          </div>

          {/* Enable API */}
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-400">Enable Backend Sync</span>
            <button
              onClick={() => setApiEnabled(!apiEnabled)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                apiEnabled ? 'bg-accent-100' : 'bg-gray-600'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  apiEnabled ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          {/* Info */}
          <div className="bg-dark-300 rounded p-3 text-xs text-gray-400">
            <p>
              When enabled, browser activities and screenshots will be sent to
              your backend server for storage and AI analysis.
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2 mt-6">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 bg-dark-300 hover:bg-dark-100 rounded transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="flex-1 px-4 py-2 bg-accent-100 hover:bg-accent-200 rounded transition-colors font-medium"
          >
            {saved ? '✓ Saved!' : 'Save'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;
