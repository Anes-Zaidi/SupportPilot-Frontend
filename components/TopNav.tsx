"use client";
import LanguageSwitcher from "./LanguageSwitcher";

export default function TopNav() {

  return (
    <div className="flex items-center justify-end h-full">
      {/* Language Switcher */}
      <div className="hidden sm:block">
        <LanguageSwitcher />
      </div>
    </div>
  );
}