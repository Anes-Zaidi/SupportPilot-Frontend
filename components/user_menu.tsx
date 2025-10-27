"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { getSession } from "../app/lib/session";
import { useEffect, useState, useCallback } from "react";
import { Session } from "@supabase/supabase-js";
import { PublicSupabaseClient } from "@/app/lib/supabase";
import { 
  FaChartLine, 
  FaSignOutAlt, 
  FaUserCircle, 
  FaQuestionCircle,
  FaChevronDown,
  FaShieldAlt
} from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import routes from "@/app/lib/routes";

interface UserMenuProps {
  variant?: 'light' | 'dark';
}

function User({ variant = 'light' }: UserMenuProps) {
  const [session, setSession] = useState<Session | null>(null);
  const [businessID, setBusinessID] = useState<string | null>(null);
  const [copilotID, setCopilotID] = useState<string | null>(null);
  const [betaAccessGranted, setBetaAccessGranted] = useState<boolean>(false);
  const { t } = useTranslation('user_menu');

  useEffect(() => {
    const fetchSession = async () => {
      const session = await getSession();
      setSession(session);

      if (session?.user?.id) {
        const { data: business, error } = await PublicSupabaseClient
          .from('business')
          .select('id')
          .eq('author_id', session.user.id)
          .single();
        setBusinessID(business?.id || null);

        // Fetch beta access status
        const { data: profile } = await PublicSupabaseClient
          .from('profile')
          .select('beta_access_granted')
          .eq('id', session.user.id)
          .single();
        setBetaAccessGranted(profile?.beta_access_granted || false);
      }
      
    };
    fetchSession();
  }, []);

  const handleSignOut = useCallback(async () => {
    try {
      await PublicSupabaseClient.auth.signOut();
      window.location.href = '/';
    } catch (error) {
      console.error('Sign out error:', error);
    }
  }, []);

  return (
    <div className="relative">
      {session ? (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className={`flex items-center gap-3 px-3 py-7 rounded-xl backdrop-blur-sm border transition-all duration-200 hover:shadow-lg group ${
                variant === 'dark'
                  ? 'bg-slate-800/50 hover:bg-slate-700/50 border-slate-600/50'
                  : 'bg-white/10 hover:bg-white/20 border-white/20'
              }`}
            >
              <Avatar className="size-9">
                <AvatarImage 
                  src={session.user.user_metadata.avatar_url as string}
                  alt={session.user.user_metadata.full_name ?? session.user.email ?? "User"}
                />
                <AvatarFallback>
                  {session.user.user_metadata.full_name?.[0] ?? session.user.email?.[0] ?? "U"}
                </AvatarFallback>
              </Avatar>
              <div className="hidden md:block text-left">
                <p className={`font-semibold text-sm leading-tight ${
                  variant === 'dark' ? 'text-white' : 'text-gray-900'
                }`}>
                  {session.user.user_metadata.full_name ?? session.user.email ?? "User"}
                </p>
              </div>
              <FaChevronDown className={`w-3 h-3 transition-transform duration-200 ${
                variant === 'dark' ? 'text-slate-400' : 'text-white/70'
              }`} />
            </Button>
          </DropdownMenuTrigger>
          
          <DropdownMenuContent 
            className={`w-72 p-0 ${variant === 'dark' ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'}`}
            align="end" 
            sideOffset={8}
          >
            {/* User Info Header */}
            <div className={`px-4 py-4 border-b ${
              variant === 'dark' 
                ? 'bg-gradient-to-r from-slate-700 to-slate-600 border-slate-600' 
                : 'bg-gradient-to-r from-blue-50 to-cyan-50 border-gray-100'
            }`}>
              <div className="flex items-center gap-3">
                <Avatar className="size-9">
                  <AvatarImage 
                    src={session.user.user_metadata.avatar_url as string}
                    alt={session.user.user_metadata.full_name ?? session.user.email ?? "User"}
                  />
                  <AvatarFallback>
                    {session.user.user_metadata.full_name?.[0] ?? session.user.email?.[0] ?? "U"}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className={`font-semibold truncate ${
                    variant === 'dark' ? 'text-white' : 'text-gray-900'
                  }`}>
                    {session.user.user_metadata.full_name ?? "User"}
                  </p>
                  <p className={`text-sm truncate ${
                    variant === 'dark' ? 'text-slate-400' : 'text-gray-600'
                  }`}>
                    {session.user.email}
                  </p>
                </div>
              </div>
            </div>

            {/* Menu Items */}
            <div className="py-2">
              {/* Beta Access Menu Items - Only show for users with beta access */}
              { (
                <>
                  {betaAccessGranted ? (
                    <DropdownMenuItem asChild>
                      <Link 
                        href={routes.DashboardId(businessID || '')} 
                        className={`flex items-center gap-3 px-4 py-1 transition-colors group cursor-pointer ${
                          variant === 'dark'
                            ? 'text-slate-300 hover:bg-slate-700 hover:text-green-400'
                            : 'text-gray-700 hover:bg-green-50 hover:text-green-700'
                        }`}
                      >
                        <div className="w-5 h-5  flex items-center justify-center transition-colors">
                          <FaChartLine className={`w-4 h-4 ${
                            variant === 'dark' ? 'text-green-400' : 'text-green-600'
                          }`} />
                        </div>
                        <div>
                          <div className="font-medium">Dashboard</div>
                          <div className={`text-xs ${
                            variant === 'dark' ? 'text-slate-500' : 'text-gray-500'
                          }`}>View dashboard</div>
                        </div>
                      </Link>
                    </DropdownMenuItem>
                  ) : (
                    <DropdownMenuItem disabled className="flex flex-col items-start gap-1 px-4 py-3">
                      <div className="flex items-center gap-3 w-full">
                        <div className="w-5 h-5 flex items-center justify-center">
                          <FaChartLine className={`w-4 h-4 ${
                            variant === 'dark' ? 'text-slate-600' : 'text-gray-400'
                          }`} />
                        </div>
                        <div className="flex-1">
                          <div className={`font-medium ${
                            variant === 'dark' ? 'text-slate-400' : 'text-gray-400'
                          }`}>Dashboard</div>
                        </div>
                      </div>
                      <div className={`text-xs pl-8 italic ${
                        variant === 'dark' ? 'text-slate-500' : 'text-gray-500'
                      }`}>
                        You'll access the dashboard as soon as your beta access is granted
                      </div>
                    </DropdownMenuItem>
                  )}


                  <DropdownMenuItem asChild>
                    <Link 
                      href="/about" 
                      className={`flex items-center gap-3 px-4 py-1 transition-colors group cursor-pointer ${
                        variant === 'dark'
                          ? 'text-slate-300 hover:bg-slate-700 hover:text-cyan-400'
                          : 'text-gray-700 hover:bg-cyan-50 hover:text-cyan-700'
                      }`}
                    >
                      <div className="w-5 h-5  flex items-center justify-center transition-colors">
                        <FaQuestionCircle className={`w-4 h-4 ${
                          variant === 'dark' ? 'text-cyan-400' : 'text-cyan-600'
                        }`} />
                      </div>
                      <div>
                        <div className="font-medium">About</div>
                        <div className={`text-xs ${
                          variant === 'dark' ? 'text-slate-500' : 'text-gray-500'
                        }`}>Learn more about us</div>
                      </div>
                    </Link>
                  </DropdownMenuItem>


                  <DropdownMenuItem asChild>
                    <Link 
                      href="/privacy" 
                      className={`flex items-center gap-3 px-4 py-1 transition-colors group cursor-pointer ${
                        variant === 'dark'
                          ? 'text-slate-300 hover:bg-slate-700 hover:text-cyan-400'
                          : 'text-gray-700 hover:bg-cyan-50 hover:text-cyan-700'
                      }`}
                    >
                      <div className="w-5 h-5  flex items-center justify-center transition-colors">
                        <FaShieldAlt className={`w-4 h-4 ${
                          variant === 'dark' ? 'text-cyan-400' : 'text-cyan-600'
                        }`} />
                      </div>  
                      <div>
                        <div className="font-medium">Privacy</div>
                        <div className={`text-xs ${
                          variant === 'dark' ? 'text-slate-500' : 'text-gray-500'
                        }`}>Learn more about our privacy policy</div>
                      </div>
                    </Link>
                  </DropdownMenuItem>                  

                  {/* Divider - Only show if there are beta menu items */}
                  <DropdownMenuSeparator />
                </>
              )}

              {/* Sign Out - Always show for all users */}
              <DropdownMenuItem 
                onClick={handleSignOut}
                variant="destructive"
                className={`flex items-center gap-3 px-4 py-1 transition-colors group cursor-pointer ${
                  variant === 'dark'
                    ? 'text-red-400 hover:bg-slate-700 hover:text-red-300'
                    : 'text-red-600 hover:bg-red-50 hover:text-red-700'
                }`}
              >
                <div className="w-5 h-5  flex items-center justify-center transition-colors">
                  <FaSignOutAlt className={`w-3 h-3 ${
                    variant === 'dark' ? 'text-red-400' : 'text-red-600'
                  }`} />
                </div>
                <div>
                  <div className="font-medium">Sign Out</div>
                  <div className={`text-xs ${
                    variant === 'dark' ? 'text-slate-500' : 'text-gray-500'
                  }`}>Leave your account</div>
                </div>
              </DropdownMenuItem>
            </div>
          </DropdownMenuContent>
        </DropdownMenu>
      ) : (
        <Button variant="ghost" asChild>
          <Link 
            href="/signup"
            className={`flex items-center gap-2 px-4 py-2 transition-colors ${
              variant === 'dark'
                ? 'text-slate-300 hover:text-blue-400'
                : 'text-gray-700 hover:text-blue-600'
            }`}
          >
            <FaUserCircle className="w-5 h-5" />
            <span className="font-medium">Sign In</span>
          </Link>
        </Button>
      )}
    </div>
  );
}

export default User;
