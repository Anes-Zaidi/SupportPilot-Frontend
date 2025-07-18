"use client";
import { FaFacebook, FaInstagram, FaWhatsapp } from "react-icons/fa";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-white border-t py-8 mt-8">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <img src="/logo.svg" alt="Acekya AI Logo" className="h-6 w-6" />
          <span className="font-bold text-lg text-blue-600">Acekya AI</span>
        </div>
        <div className="flex gap-6 text-gray-600 text-sm">
          <Link href="/about" className="hover:text-blue-600">About</Link>
          <Link href="/privacy" className="hover:text-blue-600">Privacy</Link>
          <Link href="/terms" className="hover:text-blue-600">Terms</Link>
        </div>
        <div className="flex gap-4 text-blue-600 text-xl">
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><FaFacebook /></a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><FaInstagram /></a>
          <a href="https://whatsapp.com" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><FaWhatsapp /></a>
        </div>
      </div>
      <div className="text-center text-gray-400 text-xs mt-4">&copy; {new Date().getFullYear()} Acekya AI. All rights reserved.</div>
    </footer>
  );
} 