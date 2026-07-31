import { GoogleGenerativeAI } from '@google/generative-ai';

export class AIService {
  private gemini: GoogleGenerativeAI | null = null;
  private model: any = null;

  constructor() {
    this.initializeAI();
  }

  private initializeAI() {
    const provider = process.env.AI_PROVIDER || 'gemini';
    
    if (provider === 'gemini' && process.env.GEMINI_API_KEY) {
      this.gemini = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
      this.model = this.gemini.getGenerativeModel({ model: 'gemini-1.5-flash' });
      console.log('✅ Gemini AI initialized');
    } else {
      console.warn('⚠️  AI provider not configured. Set GEMINI_API_KEY in .env');
    }
  }

  async analyzeScreenshot(dataUrl: string, url: string, title: string): Promise<string> {
    if (!this.model) {
      return 'AI analysis not available';
    }

    try {
      // Extract base64 image data
      const base64Match = dataUrl.match(/^data:image\/(\w+);base64,(.+)$/);
      if (!base64Match) {
        throw new Error('Invalid image data format');
      }

      const [, mimeType, base64Data] = base64Match;

      const prompt = `You are analyzing a screenshot from a user's browser activity.

Page URL: ${url}
Page Title: ${title}

Analyze this screenshot and provide a concise description (2-3 sentences) of:
1. What the user appears to be doing
2. The main content or purpose of the page
3. Any notable UI elements or activities

Be specific but brief.`;

      const result = await this.model.generateContent([
        prompt,
        {
          inlineData: {
            data: base64Data,
            mimeType: `image/${mimeType}`,
          },
        },
      ]);

      const response = await result.response;
      return response.text();
    } catch (error: any) {
      console.error('AI screenshot analysis error:', error);
      return `Error analyzing screenshot: ${error.message}`;
    }
  }

  async generateActivitySummary(activities: any[], screenshots: any[]): Promise<string> {
    if (!this.model) {
      return 'AI summary not available. Please configure AI provider.';
    }

    try {
      // Prepare activity data
      const activitySummary = this.prepareActivityData(activities);
      const screenshotDescriptions = screenshots
        .map((s) => `- ${s.title}: ${s.aiDescription}`)
        .join('\n');

      const prompt = `You are analyzing a user's browsing activity data. Generate a comprehensive yet concise summary.

ACTIVITY DATA:
${activitySummary}

SCREENSHOT ANALYSIS:
${screenshotDescriptions || 'No screenshots available'}

Generate a summary (3-4 paragraphs) covering:
1. Main websites and activities
2. Time spent and browsing patterns
3. Key topics or interests identified
4. Overall productivity assessment (if applicable)

Be insightful but respectful of privacy. Focus on patterns rather than specific details.`;

      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      return response.text();
    } catch (error: any) {
      console.error('AI summary generation error:', error);
      return `Error generating summary: ${error.message}`;
    }
  }

  private prepareActivityData(activities: any[]): string {
    // Count by type
    const typeCounts: any = {};
    const domains: any = {};

    activities.forEach((activity) => {
      typeCounts[activity.type] = (typeCounts[activity.type] || 0) + 1;

      if (activity.url) {
        try {
          const domain = new URL(activity.url).hostname;
          domains[domain] = (domains[domain] || 0) + 1;
        } catch (e) {
          // Skip invalid URLs
        }
      }
    });

    const topDomains = Object.entries(domains)
      .sort((a: any, b: any) => b[1] - a[1])
      .slice(0, 15)
      .map(([domain, count]) => `${domain} (${count} visits)`)
      .join(', ');

    return `
Total activities: ${activities.length}
Activity breakdown: ${JSON.stringify(typeCounts, null, 2)}
Top domains: ${topDomains}
Time range: ${activities[activities.length - 1]?.createdAt} to ${activities[0]?.createdAt}
`;
  }
}

export const aiService = new AIService();
