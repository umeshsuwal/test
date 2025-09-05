import { ReactNode } from "react";

interface EventInfoItemProps {
  icon: ReactNode;
  label: string;
  value: string;
}

export default function EventInfoItem({ icon, label, value }: EventInfoItemProps) {
  return (
    <div className="flex items-center">
      {icon}
      <div>
        <p className="font-semibold">{label}</p>
        <p className="text-gray-600">{value}</p>
      </div>
    </div>
  );
}