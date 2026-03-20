interface Props {
  title: string;
  value: number;
  color: 'green' | 'red' | 'blue';
}

export function SummaryCard({ title, value, color }: Props) {
  const colorMap = {
    green: 'text-green-600',
    red: 'text-red-600',
    blue: 'text-blue-600',
  };

  return (
    <div className="bg-white shadow rounded-lg p-6">
      <h3 className="text-sm text-gray-500">{title}</h3>
      <p className={`text-2xl font-bold mt-2 ${colorMap[color]}`}>
        ₹{value.toLocaleString()}
      </p>
    </div>
  );
}