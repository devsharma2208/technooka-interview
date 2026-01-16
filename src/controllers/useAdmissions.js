import { useEffect, useState } from "react";
import { fetchAdmissionAnalytics } from "../api/analytics";

export const useAdmissions = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [dateFilter, setDateFilter] = useState({
    startDate: "",
    endDate: "",
  });

  const loadData = async () => {
    setLoading(true);
    const res = await fetchAdmissionAnalytics(
      dateFilter.startDate,
      dateFilter.endDate
    );
    setData(res);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, [dateFilter]);

  return { data, loading, refresh: loadData, dateFilter, setDateFilter };
};
