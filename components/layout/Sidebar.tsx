"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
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
    ChevronLeft,
    ChevronRight,
    Settings
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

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

export function Sidebar() {
    const pathname = usePathname();
    const [collapsed, setCollapsed] = useState(false);

    return (
        <aside
            className={cn(
                "h-screen bg-card border-r transition-all duration-300 relative flex flex-col group/sidebar",
                collapsed ? "w-20" : "w-64"
            )}
        >
            <div className="p-4 h-16 flex items-center justify-between border-b overflow-hidden whitespace-nowrap">
                <div
                    className={cn(
                        "font-bold text-xl bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent truncate transition-all duration-300 ease-in-out pl-2",
                        collapsed ? "opacity-0 w-0 translate-x-[-10px]" : "opacity-100 w-auto translate-x-0"
                    )}
                >
                    Admin CMS
                </div>
                <Button
                    variant="ghost"
                    size="icon"
                    className={cn(
                        "ml-auto shrink-0 transition-transform duration-300",
                        collapsed && "mr-[10px] rotate-180"
                    )}
                    onClick={() => setCollapsed(!collapsed)}
                >
                    <ChevronLeft className="h-4 w-4" />
                </Button>
            </div>

            <div className="flex-1 overflow-y-auto py-4 overflow-x-hidden">
                <nav className="space-y-1 px-2">
                    {menuItems.map((item) => {
                        const isActive = pathname.startsWith(item.href);
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    "flex items-center gap-3 py-2.5 rounded-lg transition-all duration-300 ease-in-out group text-sm font-medium hover:bg-muted relative overflow-hidden",
                                    "pl-6",
                                    isActive
                                        ? "bg-primary text-primary-foreground shadow-md hover:bg-primary/90"
                                        : "text-muted-foreground",
                                )}
                                title={collapsed ? item.title : undefined}
                            >
                                <item.icon
                                    className={cn(
                                        "h-5 w-5 shrink-0 transition-all duration-300",
                                    )}
                                />

                                <span
                                    className={cn(
                                        "whitespace-nowrap overflow-hidden transition-all duration-300 ease-in-out",
                                        collapsed ? "max-w-0 opacity-0 translate-x-[-10px]" : "max-w-[200px] opacity-100 translate-x-0"
                                    )}
                                >
                                    {item.title}
                                </span>
                            </Link>
                        );
                    })}
                </nav>
            </div>

            <div className="p-4 border-t overflow-hidden">
                <Link
                    href="/settings"
                    className={cn(
                        "flex items-center gap-3 py-2.5 rounded-lg transition-all duration-300 ease-in-out group text-sm font-medium hover:bg-muted text-muted-foreground overflow-hidden",
                        "pl-6"
                    )}
                    title={collapsed ? "Settings" : undefined}
                >
                    <Settings className="h-5 w-5 shrink-0" />
                    <span
                        className={cn(
                            "whitespace-nowrap overflow-hidden transition-all duration-300 ease-in-out",
                            collapsed ? "max-w-0 opacity-0 translate-x-[-10px]" : "max-w-[200px] opacity-100 translate-x-0"
                        )}
                    >
                        Settings
                    </span>
                </Link>
            </div>
        </aside>
    );
}
