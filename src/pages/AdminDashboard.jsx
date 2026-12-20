import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import Sidebar from "../components/dashboard/Sidebar";
import StatCard from "../components/dashboard/StatCard";
import HireCancelChart from "../components/dashboard/HireCancelChart";
import TopBar from "../components/dashboard/TopBar";
import CarAvailabilityCard from "../components/dashboard/CarAvailabilityCard";
import LiveCarStatusTable from "../components/dashboard/LiveCarStatusTable";
import EarningSummaryChart from "../components/dashboard/EarningSummaryChart";

const AdminDashboard = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex bg-[#F8F7F4] font-sans">
      <Sidebar onLogout={handleLogout} />

      <main className="flex-1 p-6 grid grid-cols-1 xl:grid-cols-12 gap-6 overflow-auto">
        <section className="xl:col-span-4 space-y-5">
          <div>
            <h1 className="text-xl font-semibold text-gray-800">Todays Statistics</h1>
            <p className="text-xs text-gray-400">Tue, 14 Nov, 2022, 11.30 AM</p>
          </div>

          <StatCard
            title="Income"
            amount="$ 9460.00"
            delta="↓ 1.5%"
            isPositive={false}
            compareText="Compared to $9940 yesterday"
            lastWeekLabel="Last week income"
            lastWeekValue="$25658.00"
          />

          <StatCard
            title="Expences"
            amount="$ 5660.00"
            delta="↑ 2.5%"
            isPositive={true}
            compareText="Compared to $5240 yesterday"
            lastWeekLabel="Last week expences"
            lastWeekValue="$22658.00"
          />

          <HireCancelChart />
        </section>

        <section className="xl:col-span-8 space-y-5">
          <TopBar />
          <CarAvailabilityCard />
          <LiveCarStatusTable />
          <EarningSummaryChart />
        </section>
      </main>
    </div>
  );
};

export default AdminDashboard;