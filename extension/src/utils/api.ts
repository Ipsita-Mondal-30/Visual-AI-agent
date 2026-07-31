// API utility functions for communicating with backend

import { ActivityEvent, Screenshot } from './types';

const DEFAULT_API_URL = 'http://localhost:3000/api';

export class ApiClient {
  private baseUrl: string;
  private userId: string | null = null;

  constructor(baseUrl: string = DEFAULT_API_URL) {
    this.baseUrl = baseUrl;
    this.loadUserId();
  }

  private async loadUserId() {
    const result = await chrome.storage.local.get(['userId']);
    this.userId = result.userId || null;
  }

  async sendEvents(events: ActivityEvent[]): Promise<boolean> {
    try {
      const response = await fetch(`${this.baseUrl}/events`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId: this.userId,
          events,
        }),
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      const data = await response.json();
      
      // Save userId if returned by server
      if (data.userId && !this.userId) {
        this.userId = data.userId;
        await chrome.storage.local.set({ userId: data.userId });
      }

      return true;
    } catch (error) {
      console.error('Failed to send events:', error);
      return false;
    }
  }

  async sendScreenshot(screenshot: Screenshot): Promise<boolean> {
    try {
      const response = await fetch(`${this.baseUrl}/screenshots`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId: this.userId,
          ...screenshot,
        }),
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      return true;
    } catch (error) {
      console.error('Failed to send screenshot:', error);
      return false;
    }
  }

  async getActivity(limit: number = 100): Promise<ActivityEvent[]> {
    try {
      const response = await fetch(
        `${this.baseUrl}/activity?userId=${this.userId}&limit=${limit}`
      );

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      const data = await response.json();
      return data.activities || [];
    } catch (error) {
      console.error('Failed to fetch activity:', error);
      return [];
    }
  }

  async getSummary(): Promise<string> {
    try {
      const response = await fetch(
        `${this.baseUrl}/summary?userId=${this.userId}`
      );

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      const data = await response.json();
      return data.summary || 'No summary available';
    } catch (error) {
      console.error('Failed to fetch summary:', error);
      return 'Failed to fetch summary';
    }
  }

  setBaseUrl(url: string) {
    this.baseUrl = url;
  }
}

export const apiClient = new ApiClient();
