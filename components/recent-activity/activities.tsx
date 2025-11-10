import ActivityItem from "./activityItem"
export default function Activities() {
  return (
    <div>
      <h2 className="text-lg font-semibold text-gray-600">Recent Activities</h2>
      <p className="text-sm text-gray-500">Latest member actions accross all guild</p>
      <div className="flex flex-col gap-4 mt-4 divide-y divide-gray-200">
        <ActivityItem />
        <ActivityItem />
        <ActivityItem />
        <ActivityItem />
      </div>
    </div>
  )
}