"use client";
import Avatar from "./avatar";
import { useEffect, useState } from "react";
import { User } from "@supabase/supabase-js";
import { supabase } from "../app/lib/supabase";
import AvatarImg from "./avatar";
import LanguageSwitcher from "./LanguageSwitcher";  

export default function TopNav() {
  const [user, setUser] = useState<User | null>(null);
  useEffect(() => {
    const fetchUser = async () => {
      const { data } = await supabase.auth.getUser();
      setUser(data.user);
    };
    fetchUser().catch((error) => {
      console.error("Error fetching user:", error);
    });
  }, []);

  return (
    <header className="flex items-center justify-between h-16 px-6 bg-white border-b">
      <div className="text-lg font-semibold text-gray-700">Dashboard</div>
      <div className="flex items-center space-x-5">
        <LanguageSwitcher />
        <AvatarImg picture={user?.user_metadata.avatar_url} name={user?.email || ""} size={32} />
        <span className="text-gray-700 font-medium">{user?.email}</span>
      </div>
    </header>
  );
} 