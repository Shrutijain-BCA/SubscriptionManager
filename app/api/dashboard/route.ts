import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
    try {
        const params = new URL(request.url);
        const userId = params.searchParams.get("userId");
        if (!userId) {
            return new Response(JSON.stringify(
                { error: "userId is required" }
            ), { status: 400, headers: { "Content-Type": "application/json" } });
        }
        const subs = await prisma.subscription.findMany({ where: { userId } });

        // const totalCost = subs.reduce((acc, sub) => acc + sub.cost, 0);
        // totalMonthlycost = totalCost/12;
        const totalSubs = subs.length;
        const totalMonthlycost = subs.reduce((acc, sub) => {
            if (sub.billingCycle === "MONTHLY") {
                return acc + sub.cost;
            } else {
                return acc + sub.cost / 12;
            }
        }, 0);

        // now upcoming bills
        const today = new Date();
        const next5Days = new Date();
        next5Days.setDate(today.getDate() + 5);

        const upcomingBills = subs.filter(sub => {
            const BillingDate = new Date(sub.nextBillingDate);
            return BillingDate >= today && BillingDate <= next5Days;
        });

        // now return the data which we have prepared throughout the api above.

        return new Response(JSON.stringify({
            totalSubs, totalMonthlycost, upcomingBills
        }), {status: 200, headers: {"content-type": "application/json"}});
    } catch (error) {
        console.error("Error fetching dashboard data:", error);
        return new Response("Internal Server Error", { status: 500 });
    }
}