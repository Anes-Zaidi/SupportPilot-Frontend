"use client";

import Link from "next/link";
import { useEffect, useState, useCallback } from "react";
import { PublicSupabaseClient } from "@/app/lib/supabase";
import { 
  LayoutDashboard, 
  LogOut, 
  User as UserIcon, 
  HelpCircle,
  ChevronDown,
  ShieldCheck,
  Settings
} from "lucide-react";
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
import { useUserStore } from "@/app/lib/states/UserState";

interface UserMenuProps {
  variant?: 'light' | 'dark';
}

function User({ variant = 'dark' }: UserMenuProps) {
  const { 
    user, 
    isAuthenticated, 
    businessId, 
    isInitialized,
    initializeAuth,
    reset 
  } = useUserStore();
  const [businessID, setBusinessID] = useState<string | null>(null);

  // Initialize auth if not already initialized
  useEffect(() => {
    if (!isInitialized) {
      initializeAuth();
    }
  }, [isInitialized, initializeAuth]);

  // Fetch business ID if user is authenticated and we don't have it
  useEffect(() => {
    const fetchBusinessID = async () => {
      if (isAuthenticated && user?.id) {
        if (businessId) {
          setBusinessID(businessId);
        } else {
          const { data: business } = await PublicSupabaseClient
            .from('business')
            .select('id')
            .eq('author_id', user.id)
            .single();
          setBusinessID(business?.id?.toString() || null);
        }
      }
    };
    fetchBusinessID();
  }, [isAuthenticated, user?.id, businessId]);

  const handleSignOut = useCallback(async () => {
    try {
      await PublicSupabaseClient.auth.signOut();
      reset(); // Clear the user store
      window.location.href = '/';
    } catch (error) {
      console.error('Sign out error:', error);
    }
  }, [reset]);

  // Styles configuration
  const triggerStyles = variant === 'dark'
    ? "flex items-center gap-3 px-3 py-2 rounded-xl border border-slate-800 bg-slate-900/50 hover:bg-slate-800 hover:border-slate-700 transition-all duration-200"
    : "flex items-center gap-3 px-3 py-2 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 transition-all duration-200";

  const dropdownStyles = variant === 'dark'
    ? "bg-slate-900 border-slate-800 text-slate-300"
    : "bg-white border-gray-200 text-gray-700";

  const itemStyles = variant === 'dark'
    ? "focus:bg-slate-800 focus:text-white cursor-pointer"
    : "focus:bg-gray-100 focus:text-gray-900 cursor-pointer";

  if (!isAuthenticated || !user) {
    return (
      <Button 
        variant="ghost" 
        asChild
        className={variant === 'dark' 
          ? "text-slate-300 hover:text-white hover:bg-slate-800" 
          : "text-gray-700 hover:text-gray-900 hover:bg-gray-100"
        }
      >
        <Link href="/signup" className="flex items-center gap-2">
          <UserIcon size={18} />
          <span>Sign In</span>
        </Link>
      </Button>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className={triggerStyles}>
          <Avatar className="h-8 w-8 border border-slate-700">
            <AvatarImage 
              src={user.user_metadata.avatar_url as string}
              alt={user.user_metadata.full_name ?? "User"}
            />
            <AvatarFallback className="bg-indigo-600 text-white text-xs">
              {user.user_metadata.full_name?.[0] ?? user.email?.[0] ?? "U"}
            </AvatarFallback>
          </Avatar>
          
          <div className="flex flex-col items-start text-sm">
            <span className={`font-medium leading-none ${variant === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              {user.user_metadata.full_name?.split(' ')[0] ?? "User"}
            </span>
          </div>
          
          <ChevronDown size={14} className={`opacity-50 ${variant === 'dark' ? 'text-slate-400' : 'text-gray-500'}`} />
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent className={`w-64 p-2 mt-2 z-[110] ${dropdownStyles}`} align="end">
        
        {/* User Header */}
        <div className="px-2 py-3 mb-2 flex items-center gap-3">
          <Avatar className="h-10 w-10 border border-slate-700">
            <AvatarImage src={user.user_metadata.avatar_url as string} />
            <AvatarFallback className="bg-indigo-600 text-white text-sm">
              {user.user_metadata.full_name?.[0] ?? "U"}
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col overflow-hidden">
            <span className={`font-medium text-sm truncate ${variant === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              {user.user_metadata.full_name ?? "User"}
            </span>
            <span className="text-xs text-slate-500 truncate font-mono">
              {user.email}
            </span>
          </div>
        </div>

        <DropdownMenuSeparator className={variant === 'dark' ? 'bg-slate-800' : 'bg-gray-200'} />

        {/* Primary Actions */}
        <DropdownMenuItem asChild className={itemStyles}>
          <Link href={routes.DashboardId(businessID || '')} className="flex items-center gap-2 py-2.5">
            <LayoutDashboard size={16} className="text-indigo-500" />
            <span className="flex-1">Dashboard</span>
            {businessID && <span className="text-[10px] bg-indigo-500/10 text-indigo-400 px-1.5 py-0.5 rounded border border-indigo-500/20 font-mono">LIVE</span>}
          </Link>
        </DropdownMenuItem>

        <DropdownMenuSeparator className={variant === 'dark' ? 'bg-slate-800' : 'bg-gray-200'} />

        {/* Secondary Actions */}
        <DropdownMenuLabel className="text-xs text-slate-500 font-normal uppercase tracking-wider px-2 mt-2">
          Account
        </DropdownMenuLabel>

        <DropdownMenuItem asChild className={itemStyles}>
          <Link href="/about" className="flex items-center gap-2">
            <HelpCircle size={16} />
            <span>Help & Support</span>
          </Link>
        </DropdownMenuItem>

        <DropdownMenuItem asChild className={itemStyles}>
          <Link href="/privacy" className="flex items-center gap-2">
            <ShieldCheck size={16} />
            <span>Privacy & Security</span>
          </Link>
        </DropdownMenuItem>

        <DropdownMenuSeparator className={variant === 'dark' ? 'bg-slate-800' : 'bg-gray-200'} />

        <DropdownMenuItem 
          onClick={handleSignOut}
          className={`${itemStyles} text-red-500 focus:text-red-500 focus:bg-red-500/10`}
        >
          <div className="flex items-center gap-2 w-full">
            <LogOut size={16} />
            <span>Sign out</span>
          </div>
        </DropdownMenuItem>

      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default User;