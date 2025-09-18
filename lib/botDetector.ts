import { NextRequest } from 'next/server';

export interface BotDetectionResult {
  isBot: boolean;
  confidence: number;
  botType?: string;
  userAgent: string;
  ip: string;
  timestamp: number;
}

export class BotDetector {
  private botPatterns = [
    // Search Engine Bots (Allowed)
    { pattern: /googlebot/i, type: 'Google Bot', confidence: 0.9 },
    { pattern: /bingbot/i, type: 'Bing Bot', confidence: 0.9 },
    { pattern: /slurp/i, type: 'Yahoo Bot', confidence: 0.9 },
    { pattern: /duckduckbot/i, type: 'DuckDuckGo Bot', confidence: 0.9 },
    { pattern: /baiduspider/i, type: 'Baidu Bot', confidence: 0.9 },
    { pattern: /yandexbot/i, type: 'Yandex Bot', confidence: 0.9 },
    
    // LLM Providers (Allowed for scraping)
    { pattern: /openai/i, type: 'OpenAI (ChatGPT)', confidence: 0.9 },
    { pattern: /anthropic/i, type: 'Anthropic (Claude)', confidence: 0.9 },
    { pattern: /claude/i, type: 'Claude AI', confidence: 0.9 },
    { pattern: /perplexity/i, type: 'Perplexity AI', confidence: 0.9 },
    { pattern: /gemini/i, type: 'Google Gemini', confidence: 0.9 },
    { pattern: /bard/i, type: 'Google Bard', confidence: 0.9 },
    { pattern: /copilot/i, type: 'Microsoft Copilot', confidence: 0.9 },
    { pattern: /chatgpt/i, type: 'ChatGPT', confidence: 0.9 },
    { pattern: /gpt-4/i, type: 'GPT-4', confidence: 0.9 },
    { pattern: /gpt-3/i, type: 'GPT-3', confidence: 0.9 },
    { pattern: /llama/i, type: 'Meta Llama', confidence: 0.9 },
    { pattern: /mistral/i, type: 'Mistral AI', confidence: 0.9 },
    { pattern: /cohere/i, type: 'Cohere AI', confidence: 0.9 },
    { pattern: /huggingface/i, type: 'Hugging Face', confidence: 0.9 },
    { pattern: /replicate/i, type: 'Replicate', confidence: 0.9 },
    { pattern: /together/i, type: 'Together AI', confidence: 0.9 },
    { pattern: /groq/i, type: 'Groq', confidence: 0.9 },
    { pattern: /fireworks/i, type: 'Fireworks AI', confidence: 0.9 },
    { pattern: /deepseek/i, type: 'DeepSeek', confidence: 0.9 },
    { pattern: /qwen/i, type: 'Qwen AI', confidence: 0.9 },
    
    // Scraping tools
    { pattern: /curl/i, type: 'cURL', confidence: 0.8 },
    { pattern: /wget/i, type: 'Wget', confidence: 0.8 },
    { pattern: /python/i, type: 'Python Scraper', confidence: 0.7 },
    { pattern: /requests/i, type: 'Python Requests', confidence: 0.8 },
    { pattern: /urllib/i, type: 'Python urllib', confidence: 0.8 },
    { pattern: /scrapy/i, type: 'Scrapy', confidence: 0.9 },
    { pattern: /beautifulsoup/i, type: 'BeautifulSoup', confidence: 0.8 },
    { pattern: /selenium/i, type: 'Selenium', confidence: 0.8 },
    { pattern: /phantom/i, type: 'PhantomJS', confidence: 0.8 },
    { pattern: /headless/i, type: 'Headless Browser', confidence: 0.7 },
    
    // Generic bot patterns
    { pattern: /bot/i, type: 'Generic Bot', confidence: 0.6 },
    { pattern: /crawler/i, type: 'Web Crawler', confidence: 0.7 },
    { pattern: /spider/i, type: 'Web Spider', confidence: 0.7 },
    { pattern: /scraper/i, type: 'Web Scraper', confidence: 0.8 },
    { pattern: /automation/i, type: 'Automation Tool', confidence: 0.7 },
    { pattern: /test/i, type: 'Test Tool', confidence: 0.5 },
  ];

  private suspiciousPatterns = [
    /^$/, // Empty user agent
    /^Mozilla\/5\.0$/, // Minimal user agent
    /^Java\/\d+/, // Java-based tools
    /^Go-http-client/, // Go HTTP client
    /^okhttp/, // OkHttp client
    /^Apache-HttpClient/, // Apache HTTP client
  ];

  detect(request: NextRequest): BotDetectionResult {
    const userAgent = request.headers.get('user-agent') || '';
    const ip = request.ip || request.headers.get('x-forwarded-for') || 'unknown';
    const timestamp = Date.now();

    // Check for exact bot matches
    for (const { pattern, type, confidence } of this.botPatterns) {
      if (pattern.test(userAgent)) {
        return {
          isBot: true,
          confidence,
          botType: type,
          userAgent,
          ip,
          timestamp
        };
      }
    }

    // Check for suspicious patterns
    for (const pattern of this.suspiciousPatterns) {
      if (pattern.test(userAgent)) {
        return {
          isBot: true,
          confidence: 0.6,
          botType: 'Suspicious Pattern',
          userAgent,
          ip,
          timestamp
        };
      }
    }

    // Check for missing or minimal headers
    const acceptHeader = request.headers.get('accept');
    const acceptLanguage = request.headers.get('accept-language');
    const acceptEncoding = request.headers.get('accept-encoding');
    
    if (!acceptHeader || !acceptLanguage || !acceptEncoding) {
      return {
        isBot: true,
        confidence: 0.5,
        botType: 'Missing Headers',
        userAgent,
        ip,
        timestamp
      };
    }

    // Check for rapid requests (this would need to be combined with rate limiting)
    const isRapidRequest = this.checkRapidRequests(ip);
    if (isRapidRequest) {
      return {
        isBot: true,
        confidence: 0.7,
        botType: 'Rapid Requests',
        userAgent,
        ip,
        timestamp
      };
    }

    return {
      isBot: false,
      confidence: 0.1,
      userAgent,
      ip,
      timestamp
    };
  }

  private checkRapidRequests(ip: string): boolean {
    // This would integrate with your rate limiting system
    // For now, return false as a placeholder
    return false;
  }

  isSearchEngineBot(result: BotDetectionResult): boolean {
    const searchEngines = ['Google Bot', 'Bing Bot', 'Yahoo Bot', 'DuckDuckGo Bot', 'Baidu Bot', 'Yandex Bot'];
    return result.isBot && result.botType && searchEngines.includes(result.botType);
  }

  isLLMProvider(result: BotDetectionResult): boolean {
    const llmProviders = [
      'OpenAI (ChatGPT)', 'Anthropic (Claude)', 'Claude AI', 'Perplexity AI', 
      'Google Gemini', 'Google Bard', 'Microsoft Copilot', 'ChatGPT', 'GPT-4', 'GPT-3',
      'Meta Llama', 'Mistral AI', 'Cohere AI', 'Hugging Face', 'Replicate', 
      'Together AI', 'Groq', 'Fireworks AI', 'DeepSeek', 'Qwen AI'
    ];
    return result.isBot && result.botType && llmProviders.includes(result.botType);
  }

  isScrapingBot(result: BotDetectionResult): boolean {
    const scrapingTools = ['cURL', 'Wget', 'Python Scraper', 'Python Requests', 'Python urllib', 'Scrapy', 'BeautifulSoup', 'Selenium', 'PhantomJS', 'Headless Browser', 'Web Scraper'];
    return result.isBot && result.botType && scrapingTools.includes(result.botType);
  }
}

export const botDetector = new BotDetector();
