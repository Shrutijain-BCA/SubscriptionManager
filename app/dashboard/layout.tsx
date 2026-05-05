export default function DashboardLayout(
  { children, }: { children: React.ReactNode }
) {
  return (
    <div className="flex h-screen bg-[#0B1220] text-white">

      {/* Sidebar */}
      <div className="w-64 bg-[#0F172A] p-4">
        {/* <h1 className="text-xl font-bold mb-6">SubZen</h1> */}

        <ul className="space-y-4">
          <li className="bg-[#1E293B] p-2 rounded">Home</li>
          <li>Insight</li>
          <li>Upcoming Payments</li>
          <li>All Subscriptions</li>
        </ul>

        <button className="mt-10 bg-[#1E293B] px-4 py-2 rounded">
          Logout
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6">
        {children}
      </div>

    </div>
  )
}