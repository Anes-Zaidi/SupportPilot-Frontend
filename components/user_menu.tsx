"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import AvatarImg from "./avatar";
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
  FaChevronDown,
  FaRocket
} from "react-icons/fa";

function User() {
  const [session, setSession] = useState<Session | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { t } = useTranslation('user_menu');

  useEffect(() => {
    const fetchSession = async () => {
      const session = await getSession();
      setSession(session);
    };
    fetchSession();
  }, []);

  const handleSignOut = useCallback(async (e: React.MouseEvent) => {
    e.preventDefault();
    setIsMenuOpen(false);
    try {
      await PublicSupabaseClient.auth.signOut();
      window.location.href = '/';
    } catch (error) {
      console.error('Sign out error:', error);
    }
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      if (!target.closest('.user-menu-container')) {
        setIsMenuOpen(false);
      }
    };

    if (isMenuOpen) {
      document.addEventListener('click', handleClickOutside);
    }

    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, [isMenuOpen]);

  return (
    <div className="relative user-menu-container">
      {session ? (
        <div className="relative">
          {/* User Avatar Button */}
          <button
            onClick={toggleMenu}
            className="flex items-center gap-3 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 transition-all duration-200 hover:shadow-lg group"
          >
            <AvatarImg
              picture={session.user.user_metadata.avatar_url as string}
              name={session.user.user_metadata.full_name ?? session.user.email ?? "User"}
              size={36}
            />
            <div className="hidden md:block text-left">
              <p className="text-gray-900 font-semibold text-sm leading-tight">
              {session.user.user_metadata.full_name ?? session.user.email ?? "User"}
              </p>
              <p className="text-gray-900/70 text-xs">
                {session.user.email}
              </p>
            </div>
            <FaChevronDown 
              className={`w-3 h-3 text-white/70 transition-transform duration-200 ${
                isMenuOpen ? 'rotate-180' : ''
              }`} 
            />
          </button>

          {/* Dropdown Menu */}
          {isMenuOpen && (
            <>
              {/* Backdrop */}
              <div className="fixed inset-0 z-40" onClick={closeMenu} />
              
              {/* Menu */}
              <div className="absolute right-0 top-full mt-2 w-72 bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                
                {/* User Info Header */}
                <div className="px-4 py-4 bg-gradient-to-r from-blue-50 to-cyan-50 border-b border-gray-100">
                  <div className="flex items-center gap-3">
                    <AvatarImg
                      picture={session.user.user_metadata.avatar_url as string}
                      name={session.user.user_metadata.full_name ?? session.user.email ?? "User"}
                      size={48}
                    />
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
                  <Link 
                    href="/my-businesses" 
                    onClick={closeMenu}
                    className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                      <FaBuilding className="w-4 h-4 text-blue-600" />
                    </div>
                    <div>
                      <div className="font-medium">My Businesses</div>
                      <div className="text-xs text-gray-500">Manage your stores</div>
                    </div>
                  </Link>

                  <Link 
                    href="/my-businesses/dashboard" 
                    onClick={closeMenu}
                    className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-green-50 hover:text-green-700 transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center group-hover:bg-green-200 transition-colors">
                      <FaChartLine className="w-4 h-4 text-green-600" />
                    </div>
                    <div>
                      <div className="font-medium">Analytics</div>
                      <div className="text-xs text-gray-500">View performance</div>
                    </div>
                  </Link>

                  <Link 
                    href="/profile" 
                    onClick={closeMenu}
                    className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-purple-50 hover:text-purple-700 transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center group-hover:bg-purple-200 transition-colors">
                      <FaUser className="w-4 h-4 text-purple-600" />
                    </div>
                    <div>
                      <div className="font-medium">Profile Settings</div>
                      <div className="text-xs text-gray-500">Update your info</div>
                    </div>
                  </Link>

                  <Link 
                    href="/settings" 
                    onClick={closeMenu}
                    className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center group-hover:bg-gray-200 transition-colors">
                      <FaCog className="w-4 h-4 text-gray-600" />
                    </div>
                    <div>
                      <div className="font-medium">Account Settings</div>
                      <div className="text-xs text-gray-500">Preferences & billing</div>
                    </div>
                  </Link>

                  <Link 
                    href="/help" 
                    onClick={closeMenu}
                    className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-cyan-50 hover:text-cyan-700 transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-cyan-100 flex items-center justify-center group-hover:bg-cyan-200 transition-colors">
                      <FaQuestionCircle className="w-4 h-4 text-cyan-600" />
                    </div>
                    <div>
                      <div className="font-medium">Help & Support</div>
                      <div className="text-xs text-gray-500">Get assistance</div>
                    </div>
                  </Link>

                  {/* Divider */}
                  <div className="my-2 border-t border-gray-100" />

                  {/* Sign Out */}
                  <button
                    onClick={handleSignOut}
                    className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 hover:text-red-700 transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center group-hover:bg-red-200 transition-colors">
                      <FaSignOutAlt className="w-4 h-4 text-red-600" />
                    </div>
                    <div>
                      <div className="font-medium">Sign Out</div>
                      <div className="text-xs text-gray-500">Leave your account</div>
                    </div>
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      ) : (
        <div className="flex items-center gap-3">
          {/* Sign In Button */}
          <Link 
            href="/signup"
            className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:text-blue-600 transition-colors"
          >
            <FaUserCircle className="w-5 h-5" />
            <span className="font-medium">Sign In</span>
          </Link>

        </div>
      )}
    </div>
  );
}

export default User;
