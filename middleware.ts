import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { createMiddlewareClient } from '@supabase/auth-helpers-nextjs'
import { config } from "./app/core/config";

// Supported locales
const locales = ["en", "fr", "ar"];
const defaultLocale = "en";

// Get locale from request
function getLocale(request: NextRequest): string {
  // Check if locale is in the pathname
  const pathname = request.nextUrl.pathname;
  const pathnameHasLocale = locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  );

  if (pathnameHasLocale) {
    return pathname.split("/")[1];
  }

  // Check Accept-Language header
  const acceptLanguage = request.headers.get("accept-language");
  if (acceptLanguage) {
    const preferredLocale = acceptLanguage
      .split(",")[0]
      .split("-")[0]
      .toLowerCase();

    if (locales.includes(preferredLocale)) {
      return preferredLocale;
    }
  }

  // Check cookies
  const localeCookie = request.cookies.get("locale")?.value;
  if (localeCookie && locales.includes(localeCookie)) {
    return localeCookie;
  }

  return defaultLocale;
}

export async function middleware(request: NextRequest) {
  const supabaseUrl = config.SUPABASE_URL;
  const supabaseKey = config.SUPABASE_ROLE_KEY;
  const res = NextResponse.next()
  const supabase = createMiddlewareClient({ req: request, res }, {supabaseUrl, supabaseKey})
  await supabase.auth.getSession() // refreshes cookies if expired
  return res
}

export const configK = {
  matcher: [
    // Skip all internal paths (_next)
    "/((?!_next|api|favicon.ico|locales).*)",
  ],
};
