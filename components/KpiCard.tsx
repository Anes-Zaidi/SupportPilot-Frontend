
interface KpiCardProps {
  label: string;
  value: number;
  icon: React.ReactNode;
}

export default function KpiCard({ label, value, icon }: KpiCardProps) {
  return (
    <div className="flex items-center bg-white rounded-lg shadow p-5 w-full">
      <div className="text-blue-600 text-3xl mr-4">{icon}</div>
      <div>
        <div className="text-2xl font-bold text-gray-700">{value}</div>
        <div className="text-gray-500">{label}</div>
      </div>
    </div>
  );
}
