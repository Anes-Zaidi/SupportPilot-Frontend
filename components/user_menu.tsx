"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { getSession } from "../app/lib/session";
import { useEffect, useState, useCallback } from "react";
import { Session } from "@supabase/supabase-js";
import { PublicSupabaseClient } from "@/app/lib/supabase";
import { 
  FaUser, 
  FaChartLine, 
  FaCog, 
  FaSignOutAlt, 
  FaUserCircle, 
  FaBuilding,
  FaQuestionCircle,
  FaChevronDown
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

function User() {
  const [session, setSession] = useState<Session | null>(null);
  const [hasBetaAccess, setHasBetaAccess] = useState(false);
  const [isLoadingBetaAccess, setIsLoadingBetaAccess] = useState(true);
  const { t } = useTranslation('user_menu');

  useEffect(() => {
    const fetchSession = async () => {
      const session = await getSession();
      setSession(session);
      
      if (session?.user?.id) {
        // Check beta access status
        try {
          const { data: profile, error } = await PublicSupabaseClient
            .from('profile')
            .select('beta_access_granted')
            .eq('id', session.user.id)
            .single();
          
          if (!error && profile) {
            setHasBetaAccess(profile.beta_access_granted || false);
          }
        } catch (error) {
          console.error('Error checking beta access:', error);
        } finally {
          setIsLoadingBetaAccess(false);
        }
      } else {
        setIsLoadingBetaAccess(false);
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
              className="flex items-center gap-3 px-3 py-7 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 transition-all duration-200 hover:shadow-lg group"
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
                <p className="text-gray-900 font-semibold text-sm leading-tight">
                  {session.user.user_metadata.full_name ?? session.user.email ?? "User"}
                </p>
              </div>
              <FaChevronDown className="w-3 h-3 text-white/70 transition-transform duration-200" />
            </Button>
          </DropdownMenuTrigger>
          
          <DropdownMenuContent 
            className="w-72 p-0" 
            align="end" 
            sideOffset={8}
          >
            {/* User Info Header */}
            <div className="px-4 py-4 bg-gradient-to-r from-blue-50 to-cyan-50 border-b border-gray-100">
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
                  <p className="font-semibold text-gray-900 truncate">
                    {session.user.user_metadata.full_name ?? "User"}
                  </p>
                  <p className="text-sm text-gray-600 truncate">
                    {session.user.email}
                  </p>
                </div>
              </div>
            </div>

            {/* Menu Items */}
            <div className="py-2">
              {/* Beta Access Menu Items - Only show for users with beta access */}
              {hasBetaAccess && !isLoadingBetaAccess && (
                <>
                  <DropdownMenuItem asChild>
                    <Link 
                      href="/my-businesses" 
                      className="flex items-center gap-3 px-4 py-1 text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-colors group cursor-pointer"
                    >
                      <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                        <FaBuilding className="w-4 h-4 text-blue-600" />
                      </div>
                      <div>
                        <div className="font-medium">My Businesses</div>
                        <div className="text-xs text-gray-500">Manage your stores</div>
                      </div>
                    </Link>
                  </DropdownMenuItem>

                  <DropdownMenuItem asChild>
                    <Link 
                      href="/my-businesses/dashboard" 
                      className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-green-50 hover:text-green-700 transition-colors group cursor-pointer"
                    >
                      <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center group-hover:bg-green-200 transition-colors">
                        <FaChartLine className="w-4 h-4 text-green-600" />
                      </div>
                      <div>
                        <div className="font-medium">Analytics</div>
                        <div className="text-xs text-gray-500">View performance</div>
                      </div>
                    </Link>
                  </DropdownMenuItem>

                  <DropdownMenuItem asChild>
                    <Link 
                      href="/profile" 
                      className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-purple-50 hover:text-purple-700 transition-colors group cursor-pointer"
                    >
                      <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center group-hover:bg-purple-200 transition-colors">
                        <FaUser className="w-4 h-4 text-purple-600" />
                      </div>
                      <div>
                        <div className="font-medium">Profile Settings</div>
                        <div className="text-xs text-gray-500">Update your info</div>
                      </div>
                    </Link>
                  </DropdownMenuItem>

                  <DropdownMenuItem asChild>
                    <Link 
                      href="/settings" 
                      className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors group cursor-pointer"
                    >
                      <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center group-hover:bg-gray-200 transition-colors">
                        <FaCog className="w-4 h-4 text-gray-600" />
                      </div>
                      <div>
                        <div className="font-medium">Account Settings</div>
                        <div className="text-xs text-gray-500">Preferences & billing</div>
                      </div>
                    </Link>
                  </DropdownMenuItem>

                  <DropdownMenuItem asChild>
                    <Link 
                      href="/help" 
                      className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-cyan-50 hover:text-cyan-700 transition-colors group cursor-pointer"
                    >
                      <div className="w-10 h-10 rounded-lg bg-cyan-100 flex items-center justify-center group-hover:bg-cyan-200 transition-colors">
                        <FaQuestionCircle className="w-4 h-4 text-cyan-600" />
                      </div>
                      <div>
                        <div className="font-medium">Help & Support</div>
                        <div className="text-xs text-gray-500">Get assistance</div>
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
                className="flex items-center gap-3 px-4 py-1 text-red-600 hover:bg-red-50 hover:text-red-700 transition-colors group cursor-pointer"
              >
                <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center group-hover:bg-red-200 transition-colors">
                  <FaSignOutAlt className="w-3 h-3 text-red-600" />
                </div>
                <div>
                  <div className="font-medium">Sign Out</div>
                  <div className="text-xs text-gray-500">Leave your account</div>
                </div>
              </DropdownMenuItem>
            </div>
          </DropdownMenuContent>
        </DropdownMenu>
      ) : (
        <Button variant="ghost" asChild>
          <Link 
            href="/signup"
            className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:text-blue-600 transition-colors"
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
