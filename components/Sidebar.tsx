"use client"

import Link from "next/link"
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  CreditCard,
  Settings,
} from "lucide-react";

const navbarItems = [
    {
        label: "Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard
    },
    {
    name: "Subscriptions",
    href: "/dashboard",
    icon: CreditCard,
  },
  {
    name: "Settings",
    href: "/dashboard",
    icon: Settings,
  },
]

export default function Sidebar() {
    const pathname = usePathname();

    return(
      <div>
        <div><h1>SubANalytics</h1></div>
        {/* <div>{navbarItems.map((item)=>{
          const isActive = pathname === item.href;
        })}</div> */}
      </div>
    )
}