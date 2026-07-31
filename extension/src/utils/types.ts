// Shared type definitions

export interface ActivityEvent {
  type: 'click' | 'scroll' | 'keyboard' | 'tab_change' | 'page_load' | 'screenshot';
  url: string;
  title?: string;
  element?: string;
  timestamp: string;
  metadata?: Record<string, any>;
}

export interface Screenshot {
  id?: string;
  url: string;
  title: string;
  dataUrl: string;
  timestamp: string;
}

export interface ApiConfig {
  baseUrl: string;
  enabled: boolean;
}

export interface StorageData {
  isTracking: boolean;
  totalEvents: number;
  apiConfig: ApiConfig;
  userId?: string;
}
