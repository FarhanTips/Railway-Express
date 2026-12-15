

"use client"

import {CalendarClock,CreditCard,LayoutDashboard,MessageCircle,Route,Search,Ticket,TrainFront,Users,} from "lucide-react"
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, } from "@/components/ui/sidebar"
import Link from "next/link"
import { authClient } from "@/lib/auth-client"

const menuItemsByRole = {
    passenger: [
        { name: "Dashboard", url: "/passenger", icon: LayoutDashboard },
        { name: "Search Trains", url: "/passenger/search", icon: Search },
        { name: "My Bookings", url: "/passenger/bookings", icon: Ticket },
        { name: "Payment History", url: "/passenger/payments", icon: CreditCard },
        { name: "Chat", url: "/chat", icon: MessageCircle },
    ],
    operator: [
        { name: "Dashboard", url: "/operator", icon: LayoutDashboard },
        { name: "Add Train", url: "/operator/addTrain", icon: TrainFront },
        { name: "My Trains", url: "/operator/trains", icon: TrainFront },
        { name: "Routes", url: "/operator/routes", icon: Route },
        { name: "Schedules", url: "/operator/schedules", icon: CalendarClock },
        { name: "Bookings", url: "/operator/bookings", icon: Ticket },
        { name: "Chat", url: "/chat", icon: MessageCircle },
    ],
    admin: [
        { name: "Dashboard", url: "/admin", icon: LayoutDashboard },
        { name: "Users", url: "/admin/users", icon: Users },
        { name: "Trains", url: "/admin/trains", icon: TrainFront },
        { name: "Routes", url: "/admin/routes", icon: Route },
        { name: "Schedules", url: "/admin/schedules", icon: CalendarClock },
        { name: "Bookings", url: "/admin/bookings", icon: Ticket },
        { name: "Payments", url: "/admin/payments", icon: CreditCard },
        { name: "Chat", url: "/chat", icon: MessageCircle },
    ],
}

export function DashboardSidebar() {
    const { data: session, isPending } = authClient.useSession();

    if (isPending || !session) {
        return null;
    }

    const menuItems = menuItemsByRole[session.user.userRole] ?? [];

    return (
        <Sidebar className="top-21 h-[calc(100svh-4rem)]">
            <SidebarHeader />
            <SidebarContent>
                <SidebarGroup>
                    <SidebarMenu>
                        {menuItems.map((item) => (
                            <SidebarMenuItem key={item.name}>
                                <SidebarMenuButton render={<Link href={item.url} />}>
                                    <item.icon />
                                    <span>{item.name}</span>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        ))}
                    </SidebarMenu>
                </SidebarGroup>
            </SidebarContent>
            <SidebarFooter />
        </Sidebar>
    )
}
