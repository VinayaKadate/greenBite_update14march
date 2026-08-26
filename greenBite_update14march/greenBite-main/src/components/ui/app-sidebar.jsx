
import * as React from "react"
import {
  BookOpen,
  CookingPot,
  Command,
  Utensils,
  Frame,
  LifeBuoy,
  Users,
  PieChart,
  Send,
  UserRound,
  Award,
  Settings2,
  LayoutDashboard,
  Info,
  CircleDollarSign,
} from "lucide-react"

import { NavMain } from "@/components/nav-main"
import { NavProjects } from "@/components/nav-projects"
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
import { useAuth } from "@/UserContext"

const navMain = [
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: LayoutDashboard
   
  },
  {
    title: "NGO Donations",
    url: "/donations",
    icon: CircleDollarSign,
  },
  {
    title: "Crowd Funding",
    url: "/crowdfunding",
    icon: Users,
  },
  {
    title: "Recipe Generator",
    url: "/chatbot",
    icon: CookingPot,
  },
  {
    title: "Achievements",
    url: "/achievements",
    icon: Award,
  },
  {
    title: "About",
    url: "/about",
    icon: Info,

  },
];

const navSecondary = [
  {
    title: "Help & Feedback",
    url: "/help",
    icon: LifeBuoy,
  },
];

const projects = [
  {
    name: "Food items",
    url: "/items",
    icon: Utensils,
  },
];

export function AppSidebar(props) {
  const { user } = useAuth();

  const userData = {
    name: user?.displayName || user?.email?.split('@')[0] || "Guest",
    email: user?.email || "Not signed in",
    avatar: UserRound,
  };

  return (
    <Sidebar variant="inset" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <a href="/">
                <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                  <img src="/icon.png" alt="Logo" className="size-6" />
                </div>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-semibold">GreenBite</span>
                  <span className="truncate text-xs">Food Waste Manager</span>
                </div>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavProjects projects={projects} />
        <NavMain items={navMain} />

        <NavSecondary items={navSecondary} className="mt-auto" />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={userData} />
      </SidebarFooter>
    </Sidebar>
  )
}
