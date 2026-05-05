import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import AddSubscription from "@/components/AddSubscription";
import DeleteButton from "@/components/DeleteButton";

export default async function Dashboard() {
  const userId = "273cb80a-eaef-410c-bbf9-d2016c875eec";
  const dashboardMetadata = await fetch(`http://localhost:3000/api/dashboard?userId=${userId}`,
    { cache: "no-store" }
  );


  // User k saare subscriptions

  const subsRespone = await fetch(`http://localhost:3000/api/subscriptions?userId=${userId}`,
    { cache: "no-store" }
  );

  const subscriptions = await subsRespone.json();

  const FinalData = await dashboardMetadata.json();
  return (
    <div className="text-2xl font-semibold">
      <h1>Good Evening, User</h1>

      <div className="flex items-center gap-4">
        <Input placeholder="Search..." className="w-52" />

        <AddSubscription />
      </div>

      <div className="grid grid-cols-3 gap-4">

        <Card className="bg-[#0F172A] border-none">
          <CardContent className="p-4">
            <p className="text-gray-400 text-sm">Total Monthly</p>
            <h2 className="text-2xl font-bold">{FinalData.totalMonthlycost}</h2>
          </CardContent>
        </Card>

        <Card className="bg-[#0F172A] border-none">
          <CardContent className="p-4">
            <p className="text-gray-400 text-sm">Active Subs</p>
            <h2 className="text-2xl font-bold">{FinalData.totalSubs}</h2>
          </CardContent>
        </Card>

        <Card className="bg-[#0F172A] border-none">
          <CardContent className="p-4">
            <p className="text-gray-400 text-sm">Avg per Sub</p>
            <h2 className="text-2xl font-bold">$0</h2>
          </CardContent>
        </Card>
      </div>

      <div className="mt-6">
        <h2 className="text-lg font-semibold mb-3">Upcoming Payments</h2>

        <div className="grid grid-cols-2 gap-4">
          {FinalData.upcomingBills.length === 0 ? (
            <p className="text-gray-400">No upcoming payments</p>
          ) : (
            FinalData.upcomingBills.map((sub) => (
              <Card key={sub.id} className="bg-[#0F172A] border-none">
                <CardContent className="p-4">
                  <h3 className="font-semibold">{sub.name}</h3>
                  <p className="text-gray-400 text-sm">
                    ₹{sub.cost} • {sub.billingCycle}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    Next: {new Date(sub.nextBillingDate).toLocaleDateString()}
                  </p>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>

      <div className="mt-8">
        <h2 className="text-lg font-semibold mb-3">All Subscriptions</h2>

        <div className="grid grid-cols-2 gap-4">
          {subscriptions.length === 0 ? (
            <p className="text-gray-400">No subscriptions yet</p>
          ) : (
            subscriptions.map((sub) => (
              <Card key={sub.id} className="bg-[#0F172A] border-none">
                <CardContent className="p-4">
                  <h3 className="font-semibold">{sub.name}</h3>
                  <p className="text-gray-400 text-sm">
                    ₹{sub.cost} • {sub.billingCycle}
                  </p>
                  <DeleteButton id={sub.id} />
                  <p className="text-xs text-gray-500 mt-1">
                    Next: {new Date(sub.nextBillingDate).toLocaleDateString()}
                  </p>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  )
}