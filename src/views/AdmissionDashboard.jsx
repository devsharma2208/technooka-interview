import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  LineChart,
  Line,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

import StatCard from "./components/StatCard";
import DateFilter from "./components/DateFilter";
import Loader from "./components/Loader";
import { useAdmissions } from "../controllers/useAdmissions";

export default function AdmissionDashboard() {
  const { data, loading, refresh, dateFilter, setDateFilter } = useAdmissions();

  if (loading) return <Loader />;
  if (!data) return <p>No Data Available</p>;

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="flex justify-between mb-6">
        <h1 className="text-2xl font-bold">🎓 Admission Analytics</h1>
        <button
          onClick={refresh}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Refresh
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard title="Total Applicants" value={data.totalApplicants} />
        <StatCard title="Verified Applicants" value={data.verifiedApplicants} />
        <StatCard title="Rejected Applicants" value={data.rejectedApplicants} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
        <div className="bg-white p-4 rounded-xl shadow">
          <h2 className="mb-3 font-semibold">Applications per Program</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data.programStats}>
              <XAxis dataKey="program" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="applications" fill="#2563eb" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-4 rounded-xl shadow">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-4 gap-4">
            <h2 className="font-semibold text-lg">Application Trends</h2>
            <DateFilter
              startDate={dateFilter.startDate}
              endDate={dateFilter.endDate}
              onDateChange={(field, value) =>
                setDateFilter((prev) => ({ ...prev, [field]: value }))
              }
            />
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data.trends}>
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <CartesianGrid strokeDasharray="3 3" />
              <Line type="monotone" dataKey="count" stroke="#16a34a" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
