"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function AddSubscription() {
    const router = useRouter();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [cost, setCost] = useState("");
  const [category, setCategory] = useState("");
  const [nextBillingDate, setNextBillingDate] = useState("");
  const [billingCycle, setBillingCycle] = useState("MONTHLY");

  async function handleSubmit() {
    try{
        const res = await fetch("/api/subscriptions", {
            method: "POST",
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify({
                name, cost: Number(cost), category, nextBillingDate, billingCycle, userId: "273cb80a-eaef-410c-bbf9-d2016c875eec"
            })
        })

        setName("");
        setCost("");
        setCategory("");
        setNextBillingDate("");
        setOpen(false);
        router.refresh();
    }catch(error){
        console.log("Error adding subscription: ", error);
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-md text-sm font-medium">
        + Add Subscription
      </DialogTrigger>

      <DialogContent className="bg-[#0F172A] border-none text-white">
        <DialogHeader>
          <DialogTitle className="text-lg font-semibold">
            Add Subscription
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 mt-2">

          {/* Name */}
          <div className="space-y-1">
            <label className="text-sm text-gray-400">Name</label>
            <Input
              placeholder="Netflix"
              className="bg-[#1E293B] border-none focus-visible:ring-1 focus-visible:ring-purple-500"
              value = {name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          {/* Cost */}
          <div className="space-y-1">
            <label className="text-sm text-gray-400">Cost (₹)</label>
            <Input
              placeholder="e.g. 499"
              type="number"
              className="bg-[#1E293B] border-none focus-visible:ring-1 focus-visible:ring-purple-500"
              value = {cost}
              onChange={(e) => setCost(e.target.value)}
            />
          </div>

          {/* Category */}
          <div className="space-y-1">
            <label className="text-sm text-gray-400">Category</label>
            <Input
              placeholder="Entertainment"
              className="bg-[#1E293B] border-none focus-visible:ring-1 focus-visible:ring-purple-500"
              value = {category}
              onChange={(e) => setCategory(e.target.value)}
            />
          </div>

          {/* Date */}
          <div className="space-y-1">
            <label className="text-sm text-gray-400">Next Billing Date</label>
            <Input
              type="date"
              className="bg-[#1E293B] border-none focus-visible:ring-1 focus-visible:ring-purple-500"
              value = {nextBillingDate}
              onChange={(e) => setNextBillingDate(e.target.value)}
            />
          </div>

          <div className="space-y-1">
  <label className="text-sm text-gray-400">Billing Cycle</label>

  <Select value={billingCycle} onValueChange={setBillingCycle}>
    <SelectTrigger className="bg-[#1E293B] border-none">
      <SelectValue placeholder="Select cycle" />
    </SelectTrigger>

    <SelectContent>
      <SelectItem value="MONTHLY">Monthly</SelectItem>
      <SelectItem value="YEARLY">Yearly</SelectItem>
    </SelectContent>
  </Select>
</div>

          {/* Button */}
          <Button className="w-full bg-purple-600 hover:bg-purple-700 mt-3" type="submit" onClick={handleSubmit}>
            Add Subscription
          </Button>

        </div>
      </DialogContent>
    </Dialog>
  );
}