"use client";

import Link from "next/link";
import { CircleUserRound } from "lucide-react";
import { useTranslation } from "react-i18next";
import AvatarImg from "./avatar";
import { getSession } from "../app/lib/session";
import { useEffect, useState } from "react";
import { Session } from "@supabase/supabase-js";
import { supabase } from "@/app/lib/supabase";

function User() {
    const [session, setSession] = useState<Session | null>(null);
    useEffect(() => {
        const fetchSession = async () => {
            const session = await getSession();
            setSession(session);
        };
        fetchSession();
    }, []);

  const { t } = useTranslation();

  return (
    <div className="relative">
      {session ? (
        <div className="group relative">
          <Link href={"/dashboard"}>
            <div className="flex items-center gap-2.5 cursor-pointer transition-all hover:opacity-80">
              <AvatarImg
                picture={session.user.user_metadata.avatar_url as string}
                name={session.user.user_metadata.full_name ?? ""}
                size={45}
              />
              <p className="text-gray-800 font-semibold text-[15px] tracking-tight">
                {session.user.user_metadata.full_name}
              </p>
            </div>
          </Link>

          {/* PopUp Menu section */}

          <div
            className="absolute -left-5 top-full w-36 bg-white/95 backdrop-blur-sm shadow-lg rounded-xl p-1.5 text-[15px] 
          opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0
           transition-all duration-300 pointer-events-none group-hover:pointer-events-auto z-20"
          >

            <div className="space-y-1">
              <Link href={"/dashboard"} className="block">
                <div
                  className="px-3 py-2 rounded-lg hover:bg-gray-100/80 transition-colors
                 text-neutral-700 hover:text-neutral-900 "
                >
                  {t("homePage.header.dashboard")}
                </div>
              </Link>
              <Link href={"/settings"} className="block">
                <div className="px-3 py-2 rounded-lg hover:bg-gray-100/80 transition-colors text-neutral-700 hover:text-neutral-900">
                  {t("homePage.header.settings")}
                </div>
              </Link>
              <div
                onClick={async (e) => {
                  e.preventDefault();
                  await supabase.auth.signOut();
                }}
                className="px-3 py-2 rounded-lg hover:bg-red-50/80 transition-colors text-red-600 hover:text-red-700 cursor-pointer"
              >
                {t("homePage.header.signout")}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <Link href={"/signup"}>
          <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-lg  transition-all hover:text-blue-500 hover:bg-white/10">
            <CircleUserRound
              className="text-gray-600 transition-all"
              size={24}
            />
            <p className="text-gray-600 font-medium text-md  transition-colors">
              {t("homePage.header.signin")}
            </p>
          </div>
        </Link>
      )}
    </div>
  );
}

export default User;
