export default function ActivityItem() {
  return (
    <div className="p-2 flex flex-row">
      <div id="activity-avatar" className="me-4">
        <img className="inline-block size-12 rounded-full" src="https://images.unsplash.com/photo-1568602471122-7832951cc4c5?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=facearea&facepad=2&w=300&h=300&q=80" alt="Avatar" />
      </div>
      <div id="activity-profile" className="flex flex-col justify-center">
        <p className="font-semibold text-sm text-gray-700">John Doe - promoted to <span className="bg-amber-400 rounded-2xl px-3 text-gray-800">Senior</span></p>
        <p className="text-xs text-muted text-gray-600">Software Engineer</p>
      </div>
      <div id="activity-time" className="flex flex-col justify-center ms-auto text-right">
        <p className="text-xs text-muted text-gray-600">2 hours ago</p>
      </div>
    </div>
  )
}