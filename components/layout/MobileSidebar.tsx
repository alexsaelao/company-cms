"use client";

import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import { Sidebar } from "./Sidebar"; // We'll adapt Sidebar to double as content
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import {
    LayoutDashboard,
    Briefcase,
    Package,
    Users,
    Award,
    Info,
    Mail,
    Newspaper,
    ShieldCheck,
    Settings
} from "lucide-react";

// Duplicating menu items here for isolation or we could export them from Sidebar.tsx
// For simplicity, let's redefine close to original for the mobile specific view
const menuItems = [
    { title: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { title: "Service", href: "/services", icon: Briefcase },
    { title: "Product", href: "/products", icon: Package },
    { title: "Client", href: "/clients", icon: Users },
    { title: "Experience", href: "/experiences", icon: Award },
    { title: "About Us", href: "/about-us", icon: Info },
    { title: "Contact", href: "/contact", icon: Mail },
    { title: "News", href: "/news", icon: Newspaper },
    { title: "Admin / Users", href: "/users", icon: ShieldCheck },
];

export function MobileSidebar() {
    const [open, setOpen] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        setOpen(false); // Close on navigation
    }, [pathname]);

    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden mr-2">
                    <Menu className="h-5 w-5" />
                    <span className="sr-only">Toggle menu</span>
                </Button>
            </SheetTrigger>
            <SheetContent side="left" className="p-0 w-72">
                <div className="flex flex-col h-full bg-card">
                    <div className="p-4 h-16 flex items-center border-b">
                        <span className="font-bold text-xl bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
                            Admin CMS
                        </span>
                    </div>
                    <div className="flex-1 overflow-y-auto py-4">
                        <nav className="space-y-1 px-2">
                            {menuItems.map((item) => {
                                const isActive = pathname.startsWith(item.href);
                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        className={cn(
                                            "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors group text-sm font-medium hover:bg-muted",
                                            isActive
                                                ? "bg-primary text-primary-foreground shadow-md hover:bg-primary/90"
                                                : "text-muted-foreground",
                                        )}
                                    >
                                        <item.icon className="h-5 w-5 shrink-0" />
                                        <span>{item.title}</span>
                                    </Link>
                                );
                            })}
                        </nav>
                    </div>
                    <div className="p-4 border-t">
                        <Link
                            href="/settings"
                            className="flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors group text-sm font-medium hover:bg-muted text-muted-foreground"
                        >
                            <Settings className="h-5 w-5 shrink-0" />
                            <span>Settings</span>
                        </Link>
                    </div>
                </div>
            </SheetContent>
        </Sheet>
    );
}
