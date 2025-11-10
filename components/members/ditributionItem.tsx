export default function DistributionItem() {
  return (
    <div>
      <div className="flex flex-row gap-2">
        <div className="w-1/2">
          <p id="member-level" className="text-sm text-gray-600">Elite</p>
        </div>
        <div className="w-1/2">
          <p id="member-count" className="font-semibold text-xs text-gray-800 text-right">120 (10%)</p>
        </div>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
        <div className="bg-blue-600 h-2 rounded-full" style={{ width: '10%' }}></div>
      </div>
    </div>
  )
}