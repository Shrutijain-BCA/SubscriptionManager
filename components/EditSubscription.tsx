"use client";
import { useState } from "react";
export default function EditSubscription({ sub }) {
    const [name, setName] = useState(sub.name);
    const [cost, setCost] = useState(sub.cost);
    const [category, setCategory] = useState(sub.category);
    const [date, setDate] = useState(sub.nextBillingDate.split("T")[0]);

    async function handleUpdate() {
        try {
            await fetch(`/api/subscriptions/${sub.id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ name, cost: Number(cost), category, nextBillingDate: date })
            })

            setName("");
            setCost("");
            setCategory("");
            setDate("");
        } catch (error) {
            console.log(error)
         }
    }
    return (
        <button onClick={handleUpdate} className="text-blue-400 text-xs">
      Edit
    </button>
    )
}