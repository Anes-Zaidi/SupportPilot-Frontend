"use client";
import { useEffect, useState } from "react";
import { User } from "@supabase/supabase-js";
import { FaRobot, FaBell, FaSearch, FaCog } from "react-icons/fa";
import { PublicSupabaseClient } from "../app/lib/supabase";
import Avatar from "./avatar";
import LanguageSwitcher from "./LanguageSwitcher";

export default function TopNav() {
  const [user, setUser] = useState<User | null>(null);
  
  useEffect(() => {
    const fetchUser = async () => {
      const { data } = await PublicSupabaseClient.auth.getUser();
      setUser(data.user);
    };
    fetchUser().catch((error) => {
      console.error("Error fetching user:", error);
    });
  }, []);

  return (
    <div className="flex items-center justify-between h-full">
      {/* Left side - Search */}
      <div className="hidden md:flex items-center flex-1 max-w-md">
        <div className="relative w-full">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <FaSearch className="h-4 w-4 text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Search..."
            className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50"
          />
        </div>
      </div>

      {/* Right side - Actions and User */}
      <div className="flex items-center space-x-4 ml-4">
        {/* Notifications */}
        <button className="relative p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
          <FaBell className="w-5 h-5" />
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
        </button>

        {/* Language Switcher */}
        <div className="hidden sm:block">
          <LanguageSwitcher />
        </div>

        {/* Settings */}
        <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
          <FaCog className="w-5 h-5" />
        </button>

        {/* User Profile */}
        <div className="flex items-center space-x-3 pl-4 border-l border-gray-200">
          <div className="hidden sm:block text-right">
            <div className="text-sm font-medium text-gray-900">
              {user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'User'}
            </div>
            <div className="text-xs text-gray-500">{user?.email}</div>
          </div>
          <Avatar 
            picture={user?.user_metadata.avatar_url} 
            name={user?.user_metadata?.full_name || user?.email || ""} 
            size={36} 
          />
        </div>
      </div>
    </div>
  );
}