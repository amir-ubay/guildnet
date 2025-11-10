import Image from "next/image";
import DashboardCard from "../../components/card/dashboardCard";
import Activities from "../../components/recent-activity/activities";
import MemberDistribution from "../../components/members/memberDistribution";

export default function DashboardPage() {
  return (
    <div className="">
      <div id="dashboard-title">
        <h1 className="text-3xl font-bold">Dashboard Overview</h1>
        <h2 className="text-2xl font-semibold mt-4">Welcome back, User!</h2>
        <p className="mt-2 text-gray-600 dark:text-gray-300">
          Here is a quick overview of your account activity.
        </p>
      </div>
      
      <div id="dashboard-cards-section">
          <DashboardCard />
      </div>

      <div id="activities-and-members" className="mt-10 flex gap-6">
        <div className="w-1/2 container border p-4 rounded-xl shadow-2xs border-gray-200 bg-white">
          <Activities />
        </div>
        <div className="w-1/2 container border p-4 rounded-xl shadow-2xs border-gray-200 bg-white">
          <MemberDistribution />
        </div>
      </div>
    </div>
  );
}
