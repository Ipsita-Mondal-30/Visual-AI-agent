// Content Script for Visual AI Agent
// Runs on every webpage to capture user interactions

interface ActivityEvent {
  type: string;
  url: string;
  element?: string;
  timestamp: string;
  metadata?: any;
}

class ActivityTracker {
  private events: ActivityEvent[] = [];
  private batchInterval = 5000; // 5 seconds
  private sensitiveInputTypes = ['password', 'email', 'tel', 'credit-card', 'cc-number'];

  constructor() {
    this.init();
  }

  private init() {
    console.log('Visual AI Agent: Content script loaded');
    
    // Start batch sending interval
    setInterval(() => this.sendBatch(), this.batchInterval);
    
    // Attach event listeners
    this.attachClickListener();
    this.attachScrollListener();
    this.attachKeyboardListener();
  }

  private attachClickListener() {
    document.addEventListener('click', (e) => {
      const target = e.target as HTMLElement;
      
      // Skip if clicking on sensitive elements
      if (this.isSensitiveElement(target)) {
        return;
      }

      const event: ActivityEvent = {
        type: 'click',
        url: window.location.href,
        element: this.getElementInfo(target),
        timestamp: new Date().toISOString(),
        metadata: {
          tagName: target.tagName,
          className: target.className,
          id: target.id,
        }
      };

      this.addEvent(event);
    });
  }

  private attachScrollListener() {
    let scrollTimeout: NodeJS.Timeout;
    
    document.addEventListener('scroll', () => {
      clearTimeout(scrollTimeout);
      
      scrollTimeout = setTimeout(() => {
        const event: ActivityEvent = {
          type: 'scroll',
          url: window.location.href,
          timestamp: new Date().toISOString(),
          metadata: {
            scrollY: window.scrollY,
            scrollPercentage: (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100,
          }
        };

        this.addEvent(event);
      }, 500); // Debounce scroll events
    });
  }

  private attachKeyboardListener() {
    document.addEventListener('keydown', (e) => {
      const target = e.target as HTMLElement;
      
      // Skip if typing in sensitive fields
      if (this.isSensitiveElement(target)) {
        return;
      }

      // Only track special keys, not actual character input
      if (e.key.length > 1) { // Special keys like Enter, Tab, etc.
        const event: ActivityEvent = {
          type: 'keyboard',
          url: window.location.href,
          timestamp: new Date().toISOString(),
          metadata: {
            key: e.key,
            isInput: target.tagName === 'INPUT' || target.tagName === 'TEXTAREA',
          }
        };

        this.addEvent(event);
      }
    });
  }

  private isSensitiveElement(element: HTMLElement): boolean {
    if (element instanceof HTMLInputElement) {
      const type = element.type.toLowerCase();
      const name = element.name.toLowerCase();
      const autocomplete = element.autocomplete.toLowerCase();
      
      // Check input type
      if (this.sensitiveInputTypes.includes(type)) {
        return true;
      }
      
      // Check name attribute
      if (name.includes('password') || name.includes('credit') || 
          name.includes('card') || name.includes('cvv') || 
          name.includes('ssn')) {
        return true;
      }
      
      // Check autocomplete attribute
      if (autocomplete.includes('cc-') || autocomplete === 'current-password') {
        return true;
      }
    }
    
    return false;
  }

  private getElementInfo(element: HTMLElement): string {
    const tag = element.tagName.toLowerCase();
    const id = element.id ? `#${element.id}` : '';
    const classes = element.className ? `.${element.className.split(' ').join('.')}` : '';
    return `${tag}${id}${classes}`;
  }

  private addEvent(event: ActivityEvent) {
    this.events.push(event);
    
    // If batch is getting large, send immediately
    if (this.events.length >= 50) {
      this.sendBatch();
    }
  }

  private sendBatch() {
    if (this.events.length === 0) return;

    const batch = [...this.events];
    this.events = [];

    // Send to background script
    chrome.runtime.sendMessage({
      type: 'BATCH_EVENTS',
      events: batch,
    });
  }
}

// Initialize tracker
new ActivityTracker();
