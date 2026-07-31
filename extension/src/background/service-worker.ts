// Background Service Worker for Visual AI Agent

let isTracking = true;

// Initialize extension
chrome.runtime.onInstalled.addListener(() => {
  console.log('Visual AI Agent installed');
  chrome.storage.local.set({ 
    isTracking: true, 
    totalEvents: 0 
  });
});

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
function handleActivityEvent(event: any) {
  console.log('Activity event:', event);
  
  // Increment event counter
  chrome.storage.local.get(['totalEvents'], (result) => {
    const newTotal = (result.totalEvents || 0) + 1;
    chrome.storage.local.set({ totalEvents: newTotal });
  });
  
  // TODO: Send to backend API
  // sendToBackend([event]);
}

// Handle batch of events
function handleBatchEvents(events: any[]) {
  console.log('Batch events:', events.length);
  
  // Increment event counter
  chrome.storage.local.get(['totalEvents'], (result) => {
    const newTotal = (result.totalEvents || 0) + events.length;
    chrome.storage.local.set({ totalEvents: newTotal });
  });
  
  // TODO: Send to backend API
  // sendToBackend(events);
}

// Send events to backend (to be implemented)
async function sendToBackend(events: any[]) {
  try {
    // Will implement backend connection later
    console.log('Would send to backend:', events);
  } catch (error) {
    console.error('Error sending to backend:', error);
  }
}
