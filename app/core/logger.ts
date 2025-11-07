/**
 * Centralized logging system for the frontend application.
 * Provides structured logging with different levels and contexts.
 */

import { config } from "./config";

export enum LogLevel {
  DEBUG = 0,
  INFO = 1,
  WARN = 2,
  ERROR = 3,
  FATAL = 4,
}

interface LogEntry {
  timestamp: string;
  level: LogLevel;
  levelName: string;
  context?: string;
  message: string;
  data?: any;
  error?: Error;
  userId?: string;
  businessId?: string;
  requestId?: string;
}

interface LoggerOptions {
  context?: string;
  userId?: string;
  businessId?: string;
  requestId?: string;
}

export class Logger {
  private context: string;
  private minLevel: LogLevel;
  private userId?: string;
  private businessId?: string;
  private requestId?: string;

  constructor(context: string = "App", options: LoggerOptions = {}) {
    this.context = context;
    this.userId = options.userId;
    this.businessId = options.businessId;
    this.requestId = options.requestId;

    // Set minimum log level based on environment
    this.minLevel = config.IS_PRODUCTION ? LogLevel.WARN : LogLevel.DEBUG;

    // Override with environment variable if set
    const envLogLevel = process.env.NEXT_PUBLIC_LOG_LEVEL;
    if (envLogLevel) {
      const level =
        LogLevel[envLogLevel.toUpperCase() as keyof typeof LogLevel];
      if (level !== undefined) {
        this.minLevel = level;
      }
    }
  }

  private shouldLog(level: LogLevel): boolean {
    return level >= this.minLevel;
  }

  private formatMessage(
    level: LogLevel,
    message: string,
    data?: any,
    error?: Error
  ): LogEntry {
    return {
      timestamp: new Date().toISOString(),
      level,
      levelName: LogLevel[level],
      context: this.context,
      message,
      data,
      error,
      userId: this.userId,
      businessId: this.businessId,
      requestId: this.requestId,
    };
  }

  private output(logEntry: LogEntry): void {
    const {
      level,
      levelName,
      context,
      message,
      data,
      error,
      userId,
      businessId,
      requestId,
    } = logEntry;

    // Get colors and formatting for the log level
    const { color, bgColor, levelDisplay } = this.getLogLevelFormatting(level);

    // Create timestamp with color
    const timestamp = this.colorize(new Date().toLocaleTimeString(), "dim");

    // Create context with color
    const contextInfo = [
      context && this.colorize(`[${context}]`, "cyan"),
      requestId && this.colorize(`(${requestId})`, "magenta"),
      userId && this.colorize(`User:${userId}`, "blue"),
      businessId && this.colorize(`Business:${businessId}`, "green"),
    ]
      .filter(Boolean)
      .join(" ");

    // Create the main log message with level indicator
    const levelIndicator = this.colorize(levelDisplay, color, bgColor);
    const coloredMessage = this.colorize(message, this.getMessageColor(level));

    const logMessage = `${timestamp} ${levelIndicator} ${contextInfo} ${coloredMessage}`;

    // Choose console method based on level
    const consoleMethod = this.getConsoleMethod(level);

    if (error) {
      consoleMethod(logMessage);
      if (level >= LogLevel.ERROR) {
        console.error("Error details:", JSON.stringify(error));
      }
      if (data) {
        console.log("Additional data:", JSON.stringify(data));
      }
    } else if (data) {
      consoleMethod(logMessage);
      console.log("Data:", JSON.stringify(data));
    } else {
      consoleMethod(logMessage);
    }

    // In production, you might want to send logs to an external service
    if (config.IS_PRODUCTION && level >= LogLevel.ERROR) {
      this.sendToExternalService(logEntry);
    }
  }

  private getConsoleMethod(level: LogLevel): (...args: any[]) => void {
    switch (level) {
      case LogLevel.DEBUG:
        return console.debug;
      case LogLevel.INFO:
        return console.info;
      case LogLevel.WARN:
        return console.warn;
      case LogLevel.ERROR:
      case LogLevel.FATAL:
        return console.error;
      default:
        return console.log;
    }
  }

  private getLogLevelFormatting(level: LogLevel): {
    color: string;
    bgColor?: string;
    levelDisplay: string;
  } {
    switch (level) {
      case LogLevel.DEBUG:
        return { color: "gray", levelDisplay: "🔍 DEBUG" };
      case LogLevel.INFO:
        return { color: "blue", levelDisplay: "ℹ️  INFO " };
      case LogLevel.WARN:
        return { color: "yellow", levelDisplay: "⚠️  WARN " };
      case LogLevel.ERROR:
        return { color: "red", levelDisplay: "❌ ERROR" };
      case LogLevel.FATAL:
        return { color: "white", bgColor: "red", levelDisplay: "💀 FATAL" };
      default:
        return { color: "white", levelDisplay: "📝 LOG  " };
    }
  }

  private getMessageColor(level: LogLevel): string {
    switch (level) {
      case LogLevel.DEBUG:
        return "gray";
      case LogLevel.INFO:
        return "white";
      case LogLevel.WARN:
        return "yellow";
      case LogLevel.ERROR:
        return "red";
      case LogLevel.FATAL:
        return "red";
      default:
        return "white";
    }
  }

  private colorize(text: string, color: string, bgColor?: string): string {
    // Only apply colors in development or when explicitly enabled
    if (config.IS_PRODUCTION && !process.env.NEXT_PUBLIC_ENABLE_LOG_COLORS) {
      return text;
    }

    const colors: { [key: string]: string } = {
      reset: "\x1b[0m",
      bright: "\x1b[1m",
      dim: "\x1b[2m",

      // Text colors
      black: "\x1b[30m",
      red: "\x1b[31m",
      green: "\x1b[32m",
      yellow: "\x1b[33m",
      blue: "\x1b[34m",
      magenta: "\x1b[35m",
      cyan: "\x1b[36m",
      white: "\x1b[37m",
      gray: "\x1b[90m",

      // Background colors
      bgBlack: "\x1b[40m",
      bgRed: "\x1b[41m",
      bgGreen: "\x1b[42m",
      bgYellow: "\x1b[43m",
      bgBlue: "\x1b[44m",
      bgMagenta: "\x1b[45m",
      bgCyan: "\x1b[46m",
      bgWhite: "\x1b[47m",
    };

    let colorCode = colors[color] || "";
    let bgColorCode = bgColor
      ? colors[`bg${bgColor.charAt(0).toUpperCase() + bgColor.slice(1)}`] || ""
      : "";

    return `${colorCode}${bgColorCode}${text}${colors.reset}`;
  }

  private sendToExternalService(logEntry: LogEntry): void {
    // TODO: Implement external logging service (e.g., Sentry, LogRocket, etc.)
    // For now, we'll just store in localStorage for debugging
    try {
      const logs = JSON.parse(localStorage.getItem("app_logs") || "[]");
      logs.push(logEntry);
      // Keep only last 100 logs
      if (logs.length > 100) {
        logs.splice(0, logs.length - 100);
      }
      localStorage.setItem("app_logs", JSON.stringify(logs));
    } catch (e) {
      // Ignore localStorage errors
    }
  }

  // Public logging methods
  debug(message: string, data?: any): void {
    if (this.shouldLog(LogLevel.DEBUG && config.IS_DEVELOPMENT)) {
      this.output(this.formatMessage(LogLevel.DEBUG, message, data));
    }
  }

  info(message: string, data?: any): void {
    if (this.shouldLog(LogLevel.INFO)) {
      this.output(this.formatMessage(LogLevel.INFO, message, data));
    }
  }

  warn(message: string, data?: any): void {
    if (this.shouldLog(LogLevel.WARN)) {
      this.output(this.formatMessage(LogLevel.WARN, message, data));
    }
  }

  error(message: string, error?: Error | any, data?: any): void {
    if (this.shouldLog(config.IS_DEVELOPMENT ? LogLevel.ERROR : LogLevel.INFO)) {
      const errorObj =
        error instanceof Error ? error : new Error(String(error));
      this.output(this.formatMessage(LogLevel.ERROR, message, data, errorObj));
    }
  }

  fatal(message: string, error?: Error | any, data?: any): void {
    if (this.shouldLog(config.IS_DEVELOPMENT ? LogLevel.FATAL : LogLevel.INFO)) {
      const errorObj =
        error instanceof Error ? error : new Error(String(error));
      this.output(this.formatMessage(LogLevel.FATAL, message, data, errorObj));
    }
  }

  // Create a child logger with additional context
  child(context: string, options: Partial<LoggerOptions> = {}): Logger {
    const childContext = this.context ? `${this.context}:${context}` : context;
    return new Logger(childContext, {
      userId: options.userId || this.userId,
      businessId: options.businessId || this.businessId,
      requestId: options.requestId || this.requestId,
    });
  }

  // Update logger context
  setUserId(userId: string): void {
    this.userId = userId;
  }

  setBusinessId(businessId: string): void {
    this.businessId = businessId;
  }

  setRequestId(requestId: string): void {
    this.requestId = requestId;
  }

  // Performance logging
  time(label: string): void {
    if (config.IS_DEVELOPMENT) {
      console.time(`${this.context}:${label}`);
    }
  }

  timeEnd(label: string): void {
    if (config.IS_DEVELOPMENT) {
      console.timeEnd(`${this.context}:${label}`);
    }
  }

  // Group logging
  group(label: string): void {
    if (config.IS_DEVELOPMENT) {
      console.group(`${this.context}:${label}`);
    }
  }

  groupEnd(): void {
    if (config.IS_DEVELOPMENT) {
      console.groupEnd();
    }
  }
}

// Factory function to create loggers
export function getLogger(
  context: string,
  options: LoggerOptions = {}
): Logger {
  return new Logger(context, options);
}

// Default logger instance
export const logger = getLogger("App");

// Export for convenience
export default logger;

// Helper function for API request logging
export function logApiRequest(method: string, url: string, data?: any): void {
  const apiLogger = getLogger("API");
  apiLogger.info(`${method} ${url}`, { requestData: data });
}

export function logApiResponse(
  method: string,
  url: string,
  status: number,
  data?: any,
  duration?: number
): void {
  const apiLogger = getLogger("API");
  const message = `${method} ${url} - ${status}`;
  const logData = {
    responseData: data,
    duration: duration ? `${duration}ms` : undefined,
  };

  if (status >= 400) {
    apiLogger.error(message, undefined, logData);
  } else {
    apiLogger.info(message, logData);
  }
}

// Helper function for component lifecycle logging
export function logComponentLifecycle(
  componentName: string,
  lifecycle: "mount" | "unmount" | "update",
  data?: any
): void {
  if (config.IS_DEVELOPMENT) {
    const componentLogger = getLogger("Component");
    componentLogger.debug(`${componentName} ${lifecycle}`, data);
  }
}
