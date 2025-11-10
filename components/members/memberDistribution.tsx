import DistributionItem from "./ditributionItem"
export default function MemberDistribution() {
  return (
    <div>
      <h2 className="text-lg font-semibold text-gray-600">Member Distribution</h2>
      <p className="text-sm text-gray-500">Members accross different levels</p>
      <div className="flex flex-col gap-4 mt-4 divide-y divide-gray-200">
        <DistributionItem />
        <DistributionItem />
        <DistributionItem />
        <DistributionItem />
      </div>
    </div>
  )
}