"use client";

import { useParams } from "next/navigation";
import { Sidebar } from "@/components/ui/sidebar";

export default function DashboardPage() {
  const { b_id } = useParams() as { b_id: string };

  return (
    <Sidebar>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Dashboard</h1>
          <p className="text-slate-400">Welcome to your business dashboard</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-slate-800 p-6 rounded-lg border border-slate-700">
            <h3 className="text-lg font-semibold text-white mb-2">Total Copilots</h3>
            <p className="text-3xl font-bold text-blue-400">0</p>
          </div>
          
          <div className="bg-slate-800 p-6 rounded-lg border border-slate-700">
            <h3 className="text-lg font-semibold text-white mb-2">Active Conversations</h3>
            <p className="text-3xl font-bold text-green-400">0</p>
          </div>
          
          <div className="bg-slate-800 p-6 rounded-lg border border-slate-700">
            <h3 className="text-lg font-semibold text-white mb-2">Total Users</h3>
            <p className="text-3xl font-bold text-purple-400">0</p>
          </div>
        </div>
      </div>
    </Sidebar>
  );
}
