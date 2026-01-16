import axios from "axios";

export const fetchAdmissionAnalytics = async (startDate, endDate) => {
  await new Promise((res) => setTimeout(res, 800));

  let trends = [
    { date: "2026-01-01", count: 80 },
    { date: "2026-01-05", count: 120 },
    { date: "2026-01-10", count: 200 },
    { date: "2026-01-15", count: 260 },
    { date: "2026-01-16", count: 340 },
  ];

  if (startDate) {
    trends = trends.filter((t) => t.date >= startDate);
  }
  if (endDate) {
    trends = trends.filter((t) => t.date <= endDate);
  }

  return {
    totalApplicants: 1240,
    verifiedApplicants: 890,
    rejectedApplicants: 120,

    programStats: [
      { program: "B.Tech", applications: 420 },
      { program: "MBA", applications: 310 },
      { program: "BCA", applications: 260 },
      { program: "MCA", applications: 250 },
    ],

    trends,
  };
};
