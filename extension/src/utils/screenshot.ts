// Screenshot capture utility

import { Screenshot } from './types';

export class ScreenshotCapture {
  async captureActiveTab(): Promise<Screenshot | null> {
    try {
      // Get active tab
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      
      if (!tab || !tab.id) {
        console.error('No active tab found');
        return null;
      }

      // Capture visible tab
      const dataUrl = await chrome.tabs.captureVisibleTab(undefined, {
        format: 'png',
      });

      const screenshot: Screenshot = {
        url: tab.url || '',
        title: tab.title || 'Untitled',
        dataUrl,
        timestamp: new Date().toISOString(),
      };

      return screenshot;
    } catch (error) {
      console.error('Failed to capture screenshot:', error);
      return null;
    }
  }

  async startPeriodicCapture(intervalMinutes: number = 5) {
    const intervalMs = intervalMinutes * 60 * 1000;
    
    setInterval(async () => {
      const screenshot = await this.captureActiveTab();
      if (screenshot) {
        // Send to background script
        chrome.runtime.sendMessage({
          type: 'SCREENSHOT_CAPTURED',
          screenshot,
        });
      }
    }, intervalMs);
  }
}

export const screenshotCapture = new ScreenshotCapture();
