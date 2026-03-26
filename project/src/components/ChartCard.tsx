import { ReactNode } from 'react';

interface ChartCardProps {
  title: string;
  children: ReactNode;
  icon?: ReactNode;
}

export default function ChartCard({ title, children, icon }: ChartCardProps) {
  return (
    <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-lg p-6 hover:border-gray-600 transition-all">
      <div className="flex items-center gap-3 mb-6">
        {icon && <div className="text-green-400">{icon}</div>}
        <h3 className="text-white font-semibold text-lg">{title}</h3>
      </div>
      <div>{children}</div>
    </div>
  );
}
