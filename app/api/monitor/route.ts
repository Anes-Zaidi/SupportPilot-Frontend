import { NextRequest, NextResponse } from 'next/server';
import { botDetector, BotDetectionResult } from '@/lib/botDetector';
import { rateLimiters } from '@/lib/rateLimiter';

interface MonitoringData {
  timestamp: number;
  ip: string;
  userAgent: string;
  isBot: boolean;
  botType?: string;
  confidence: number;
  endpoint: string;
  method: string;
  responseTime: number;
}

class MonitoringService {
  private logs: MonitoringData[] = [];
  private maxLogs = 1000; // Keep last 1000 requests

  log(data: MonitoringData) {
    this.logs.push(data);
    if (this.logs.length > this.maxLogs) {
      this.logs.shift(); // Remove oldest log
    }
  }

  getStats() {
    const now = Date.now();
    const last24h = this.logs.filter(log => now - log.timestamp < 24 * 60 * 60 * 1000);
    const last1h = this.logs.filter(log => now - log.timestamp < 60 * 60 * 1000);

    const botStats = {
      total: last24h.length,
      bots: last24h.filter(log => log.isBot).length,
      searchEngines: last24h.filter(log => 
        log.isBot && botDetector.isSearchEngineBot(log as BotDetectionResult)
      ).length,
      llmProviders: last24h.filter(log => 
        log.isBot && botDetector.isLLMProvider(log as BotDetectionResult)
      ).length,
      scrapers: last24h.filter(log => 
        log.isBot && botDetector.isScrapingBot(log as BotDetectionResult)
      ).length,
      last1h: {
        total: last1h.length,
        bots: last1h.filter(log => log.isBot).length
      }
    };

    const topBots = this.getTopBots(last24h);
    const topIPs = this.getTopIPs(last24h);

    return {
      botStats,
      topBots,
      topIPs,
      recentActivity: this.logs.slice(-10) // Last 10 requests
    };
  }

  private getTopBots(logs: MonitoringData[]) {
    const botCounts = new Map<string, number>();
    logs.filter(log => log.isBot).forEach(log => {
      const key = log.botType || 'Unknown Bot';
      botCounts.set(key, (botCounts.get(key) || 0) + 1);
    });
    return Array.from(botCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10);
  }

  private getTopIPs(logs: MonitoringData[]) {
    const ipCounts = new Map<string, number>();
    logs.forEach(log => {
      ipCounts.set(log.ip, (ipCounts.get(log.ip) || 0) + 1);
    });
    return Array.from(ipCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10);
  }
}

const monitoringService = new MonitoringService();

export async function GET(request: NextRequest) {
  try {
    const stats = monitoringService.getStats();
    return NextResponse.json({
      success: true,
      data: stats,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Monitoring error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to get monitoring data' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const startTime = Date.now();
    const body = await request.json();
    const { endpoint, method } = body;

    // Detect bot
    const botResult = botDetector.detect(request);
    
    // Log the request
    const monitoringData: MonitoringData = {
      timestamp: Date.now(),
      ip: botResult.ip,
      userAgent: botResult.userAgent,
      isBot: botResult.isBot,
      botType: botResult.botType,
      confidence: botResult.confidence,
      endpoint: endpoint || request.nextUrl.pathname,
      method: method || request.method,
      responseTime: Date.now() - startTime
    };

    monitoringService.log(monitoringData);

    // Log to console for debugging
    if (botResult.isBot) {
      console.log(`Bot detected: ${botResult.botType} (${botResult.confidence}) - ${botResult.ip} - ${botResult.userAgent}`);
    }

    return NextResponse.json({
      success: true,
      botDetected: botResult.isBot,
      botType: botResult.botType,
      confidence: botResult.confidence
    });
  } catch (error) {
    console.error('Monitoring POST error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to log monitoring data' },
      { status: 500 }
    );
  }
}
