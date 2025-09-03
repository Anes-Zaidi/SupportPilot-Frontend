export default function StatCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: string | number }) {
    return (
      <div className="bg-white rounded-lg shadow p-4 flex flex-col items-center justify-center">
        <div className="text-blue-600 text-2xl mb-2">{icon}</div>
        <div className="text-2xl text-gray-800 font-bold mb-1">{value}</div>
        <div className="text-gray-500 text-sm text-center">{label}</div>
      </div>
    );
  }