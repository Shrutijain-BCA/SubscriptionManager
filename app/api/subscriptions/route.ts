import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
    const data = await request.json();
    const { name, cost, billingCycle, nextBillingDate, category, userId } = data;
    console.log(data);

    if (!name) {
        return new Response("Name is required", { status: 400 });
    }

    if (!nextBillingDate || isNaN(new Date(nextBillingDate).getTime())) {
        return new Response("Invalid date", { status: 400 });
    }

    // cost validation
    if (typeof cost !== "number" || cost <= 0) {
        return new Response("Invalid cost", { status: 400 });
    }

    // billingCycle validation
    if (!["MONTHLY", "YEARLY"].includes(billingCycle)) {
        return new Response("Invalid billing cycle", { status: 400 });
    }

    const subscription = await prisma.subscription.create({
        data: {
            name,
            cost,
            billingCycle,
            nextBillingDate: new Date(nextBillingDate),
            category,
            userId
        }
    });
    return new Response(JSON.stringify(subscription), { status: 201, headers: { "Content-Type": "application/json" } });
}

export async function GET(request: Request) {
    try {
        const params = new URL(request.url);
        const userId = params.searchParams.get("userId");
        if (!userId) {
            return new Response(JSON.stringify({ error: "userId is required" }), {
                status: 400,
                headers: { "Content-Type": "application/json" }
            });
        }

        const userSubscriptions = await prisma.subscription.findMany({
            where: { userId },
            orderBy: { createdAt: "desc" }
        })

        return new Response(JSON.stringify(userSubscriptions), { status: 200 });
    } catch (error) {
        console.error("Error fetching subscriptions:", error);
        return new Response("Internal Server Error", { status: 500 });
    }
}
