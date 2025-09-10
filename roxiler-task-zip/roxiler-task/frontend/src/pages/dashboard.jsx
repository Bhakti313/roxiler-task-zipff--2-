import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

function Dashboard() {
  const [stats, setStats] = useState({});
  const role = localStorage.getItem("role");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchStats = async () => {
      try {
        if (role === "admin") {
          const res = await api.get("/users"); // only admin can see users
          setStats({ totalUsers: res.data.length });
        } else if (role === "store_owner") {
          const res = await api.get("/stores"); // example for store owner
          setStats({ totalStores: res.data.length });
        } else {
          navigate("/stores"); // normal users go to stores page
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchStats();
  }, [role, navigate]);

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">
      {role === "admin" && <h2 className="text-2xl font-bold">Admin Dashboard - Users: {stats.totalUsers}</h2>}
      {role === "store_owner" && <h2 className="text-2xl font-bold">Store Owner Dashboard - Stores: {stats.totalStores}</h2>}
    </div>
  );
}

export default Dashboard;