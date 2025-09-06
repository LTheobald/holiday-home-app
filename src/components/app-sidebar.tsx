"use client"

import * as React from "react"
import {
  ArrowUpCircleIcon,
  CalendarIcon,
  CalendarCheck2Icon,
  HelpCircleIcon,
  HouseIcon,
  LayoutDashboardIcon,
  PiggyBankIcon,
  SearchIcon,
  SettingsIcon,
  UserIcon,
} from "lucide-react"

import { NavAdmin } from "@/components/nav-admin"
import { NavMain } from "@/components/nav-main"
import { NavSecondary } from "@/components/nav-secondary"
import { NavUser } from "@/components/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

export type SidebarUser = {
  name?: string | null
  email?: string | null
  avatar?: string | null
}

export function AppSidebar(
  { user, ...props }: React.ComponentProps<typeof Sidebar> & { user?: SidebarUser }
) {
  const data = {
    user: {
      name: user?.name ?? "Guest",
      email: user?.email ?? "",
      avatar: user?.avatar ?? "/avatars/shadcn.jpg",
    },
    navMain: [
      {
        title: "Dashboard",
        url: "#",
        icon: LayoutDashboardIcon,
      },
      {
        title: "Calendar",
        url: "#",
        icon: CalendarIcon,
      },
      {
        title: "Reservations",
        url: "#",
        icon: CalendarCheck2Icon,
      }
    ],
    navSecondary: [
      {
        title: "Settings",
        url: "#",
        icon: SettingsIcon,
      },
      {
        title: "Get Help",
        url: "#",
        icon: HelpCircleIcon,
      },
      {
        title: "Search",
        url: "#",
        icon: SearchIcon,
      },
    ],
    navAdmin: [
      {
        name: "Guests",
        url: "#",
        icon: UserIcon,
      },
      {
        name: "Prices",
        url: "#",
        icon: PiggyBankIcon,
      },
      {
        name: "Property",
        url: "#",
        icon: HouseIcon,
      },
    ],
  }

  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              className="data-[slot=sidebar-menu-button]:!p-1.5"
            >
              <a href="#">
                <ArrowUpCircleIcon className="h-5 w-5" />
                <span className="text-base font-semibold">Acme Inc.</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        <NavAdmin items={data.navAdmin} />
        <NavSecondary items={data.navSecondary} className="mt-auto" />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
    </Sidebar>
  )
}
