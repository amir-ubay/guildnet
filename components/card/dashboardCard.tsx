import DashboardCardItem from "./dashboardCardItem";

export default function DashboardCard() {
  return (
    <div className="container flex flex-row gap-6 mt-6" id="dashboard-cards">
        <div className="w-1/4">
          <DashboardCardItem />
        </div>
        <div className="w-1/4">
          <DashboardCardItem />
        </div>
        <div className="w-1/4">
          <DashboardCardItem />
        </div>
        <div className="w-1/4">
          <DashboardCardItem />
        </div>
      </div>
  )
}