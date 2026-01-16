export default function StatCard({ title, value }) {
  let color = "text-green-600";
  if (value > 1000) color = "text-red-600";
  else if (value > 500) color = "text-orange-500";

  return (
    <div className="bg-white shadow rounded-xl p-4 text-center">
      <p className="text-gray-500">{title}</p>
      <h2 className={`text-3xl font-bold ${color}`}>{value}</h2>
    </div>
  );
}
