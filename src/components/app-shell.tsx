
"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BotMessageSquare,
  Cog,
  Compass,
  MessageSquare,
  Mountain,
  QrCode,
  Users,
  Wallet,
} from "lucide-react";

import { cn } from "@/lib/utils";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarProvider,
  SidebarInset,
  useSidebar,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { users } from "@/lib/data";
import { useIsMobile } from "@/hooks/use-mobile";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";

const navItems = [
  { href: "/", label: "Chats", icon: MessageSquare },
  { href: "/stories", label: "Stories", icon: Mountain },
  { href: "/discover", label: "Discover", icon: Compass },
  { href: "/payments", label: "Payments", icon: Wallet },
  { href: "/support", label: "Support", icon: BotMessageSquare },
  { href: "/settings", label: "Settings", icon: Cog },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const isMobile = useIsMobile();
  return (
    <SidebarProvider>
      <div className="flex h-screen w-full">
        <AppSidebar />
        <div className="flex flex-1 flex-col">
          {children}
          {isMobile && <BottomNav />}
        </div>
      </div>
    </SidebarProvider>
  );
}

function AppSidebar() {
  const pathname = usePathname();
  const currentUser = users[0];

  return (
    <Sidebar
      variant="sidebar"
      collapsible="icon"
      className="hidden border-r border-sidebar-border bg-sidebar md:flex"
    >
      <SidebarHeader className="h-16 flex items-center justify-between p-2">
        <Dialog>
            <DialogTrigger asChild>
                <Button variant="ghost" className="h-10 w-10 rounded-full p-0">
                <Avatar className="h-10 w-10">
                    <AvatarImage src={currentUser.avatar} alt={currentUser.name} />
                    <AvatarFallback>{currentUser.name.charAt(0)}</AvatarFallback>
                </Avatar>
                </Button>
            </DialogTrigger>
            <DialogContent className="max-w-xs">
                <DialogHeader className="items-center text-center">
                <div className="rounded-lg bg-white p-4">
                    <QrCode className="h-40 w-40" />
                </div>
                <DialogTitle className="mt-4 text-2xl font-bold">
                    {currentUser.name}
                </DialogTitle>
                <DialogDescription>
                    {currentUser.status}
                </DialogDescription>
                </DialogHeader>
                <p className="text-center text-sm text-muted-foreground">
                Scan this code to add me on SonicChat.
                </p>
            </DialogContent>
        </Dialog>
        <Dialog>
             <DialogTrigger asChild>
                <Button variant="ghost" size="icon">
                    <QrCode />
                </Button>
            </DialogTrigger>
            <DialogContent className="max-w-xs">
                <DialogHeader className="items-center text-center">
                 <div className="rounded-lg bg-white p-4">
                    <QrCode className="h-40 w-40" />
                </div>
                <DialogTitle className="mt-4 text-2xl font-bold">
                    Scan to Pay or Connect
                </DialogTitle>
                <DialogDescription>
                    Point your camera at a QR code to quickly send money or add a new friend.
                </DialogDescription>
                </DialogHeader>
                <Button className="mt-4 w-full">Open Camera</Button>
            </DialogContent>
        </Dialog>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.label}>
                <Link href={item.href} className="w-full">
                    <SidebarMenuButton
                    isActive={pathname.startsWith(item.href) && (item.href !== '/' || pathname === '/')}
                    tooltip={item.label}
                    size="lg"
                    >
                        <item.icon />
                        <span>{item.label}</span>
                    </SidebarMenuButton>
                </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
    </Sidebar>
  );
}

function BottomNav() {
  const pathname = usePathname();
  const mainNavItems = navItems.slice(0, 4);

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t bg-background/95 backdrop-blur-sm">
      <nav className="grid h-16 grid-cols-4 items-center justify-items-center">
        {mainNavItems.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className={cn(
              "flex flex-col items-center gap-1 rounded-md p-2 text-xs font-medium transition-colors",
              pathname === item.href
                ? "text-accent-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <item.icon className="h-5 w-5" />
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}
