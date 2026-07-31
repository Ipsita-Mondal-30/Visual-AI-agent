// Background Service Worker for Visual AI Agent

import { apiClient } from '../utils/api';
import { screenshotCapture } from '../utils/screenshot';
import type { ActivityEvent, Screenshot } from '../utils/types';

let isTracking = true;
let apiEnabled = false;

// Initialize extension
chrome.runtime.onInstalled.addListener(() => {
  console.log('Visual AI Agent installed');
  chrome.storage.local.set({ 
    isTracking: true, 
    totalEvents: 0,
    apiConfig: {
      baseUrl: 'http://localhost:3000/api',
      enabled: false,
    }
  });
  
  // Load API config
  loadApiConfig();
});

// Load API configuration
async function loadApiConfig() {
  const result = await chrome.storage.local.get(['apiConfig']);
  if (result.apiConfig) {
    apiEnabled = result.apiConfig.enabled;
    if (result.apiConfig.baseUrl) {
      apiClient.setBaseUrl(result.apiConfig.baseUrl);
    }
  }
}

// Listen for messages from content scripts and popup
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  switch (message.type) {
    case 'TOGGLE_TRACKING':
      isTracking = message.enabled;
      console.log(`Tracking ${isTracking ? 'enabled' : 'disabled'}`);
      break;
    
    case 'ACTIVITY_EVENT':
      if (isTracking) {
        handleActivityEvent(message.data);
      }
      break;
    
    case 'BATCH_EVENTS':
      if (isTracking) {
        handleBatchEvents(message.events);
      }
      break;
    
    case 'SCREENSHOT_CAPTURED':
      if (isTracking) {
        handleScreenshot(message.screenshot);
      }
      break;
    
    case 'CAPTURE_SCREENSHOT':
      captureScreenshotNow();
      break;
    
    case 'UPDATE_API_CONFIG':
      updateApiConfig(message.config);
      break;
  }
  
  return true;
});

// Track tab changes
chrome.tabs.onActivated.addListener((activeInfo) => {
  if (!isTracking) return;
  
  chrome.tabs.get(activeInfo.tabId, (tab) => {
    if (tab.url) {
      const event = {
        type: 'tab_change',
        url: tab.url,
        title: tab.title,
        timestamp: new Date().toISOString(),
      };
      handleActivityEvent(event);
    }
  });
});

// Track URL changes
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (!isTracking) return;
  
  if (changeInfo.status === 'complete' && tab.url) {
    const event = {
      type: 'page_load',
      url: tab.url,
      title: tab.title,
      timestamp: new Date().toISOString(),
    };
    handleActivityEvent(event);
  }
});

// Handle single activity event
function handleActivityEvent(event: ActivityEvent) {
  console.log('Activity event:', event);
  
  // Increment event counter
  chrome.storage.local.get(['totalEvents'], (result) => {
    const newTotal = (result.totalEvents || 0) + 1;
    chrome.storage.local.set({ totalEvents: newTotal });
  });
  
  // Send to backend if enabled
  if (apiEnabled) {
    sendToBackend([event]);
  }
}

// Handle batch of events
function handleBatchEvents(events: ActivityEvent[]) {
  console.log('Batch events:', events.length);
  
  // Increment event counter
  chrome.storage.local.get(['totalEvents'], (result) => {
    const newTotal = (result.totalEvents || 0) + events.length;
    chrome.storage.local.set({ totalEvents: newTotal });
  });
  
  // Send to backend if enabled
  if (apiEnabled) {
    sendToBackend(events);
  }
}

// Handle screenshot
function handleScreenshot(screenshot: Screenshot) {
  console.log('Screenshot captured:', screenshot.url);
  
  if (apiEnabled) {
    sendScreenshotToBackend(screenshot);
  }
}

// Capture screenshot on demand
async function captureScreenshotNow() {
  const screenshot = await screenshotCapture.captureActiveTab();
  if (screenshot) {
    handleScreenshot(screenshot);
  }
}

// Update API configuration
function updateApiConfig(config: any) {
  apiEnabled = config.enabled;
  if (config.baseUrl) {
    apiClient.setBaseUrl(config.baseUrl);
  }
  chrome.storage.local.set({ apiConfig: config });
}

// Send events to backend
async function sendToBackend(events: ActivityEvent[]) {
  try {
    const success = await apiClient.sendEvents(events);
    if (success) {
      console.log(`Sent ${events.length} events to backend`);
    }
  } catch (error) {
    console.error('Error sending to backend:', error);
  }
}

// Send screenshot to backend
async function sendScreenshotToBackend(screenshot: Screenshot) {
  try {
    const success = await apiClient.sendScreenshot(screenshot);
    if (success) {
      console.log('Screenshot sent to backend');
    }
  } catch (error) {
    console.error('Error sending screenshot:', error);
  }
}
