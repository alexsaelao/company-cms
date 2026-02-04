"use client";

import { useState } from "react";
import { DataTable } from "@/components/shared/DataTable";
import { ColumnDef } from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MoreHorizontal, Plus, Info, Pencil, Trash } from "lucide-react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

// Mock data strictly for About Us (could be moved to lib/mock-data.ts)
interface AboutSection {
    id: string;
    title: string;
    type: 'content' | 'team' | 'history';
    status: 'published' | 'draft';
}

const mockAboutSections: AboutSection[] = [
    { id: '1', title: 'Mission & Vision', type: 'content', status: 'published' },
    { id: '2', title: 'Our Story', type: 'history', status: 'published' },
    { id: '3', title: 'Leadership Team', type: 'team', status: 'published' },
    { id: '4', title: 'Company Culture', type: 'content', status: 'draft' },
];

export default function AboutUsPage() {
    const [data] = useState<AboutSection[]>(mockAboutSections);

    const columns: ColumnDef<AboutSection>[] = [
        {
            accessorKey: "title",
            header: "Section Title",
            cell: ({ row }) => (
                <div className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded bg-muted flex items-center justify-center">
                        <Info className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <span className="font-medium">{row.getValue("title")}</span>
                </div>
            )
        },
        {
            accessorKey: "type",
            header: "Type",
            cell: ({ row }) => <Badge variant="outline" className="capitalize">{row.getValue("type")}</Badge>
        },
        {
            accessorKey: "status",
            header: "Status",
            cell: ({ row }) => {
                const status = row.getValue("status") as string;
                return (
                    <Badge variant={status === "published" ? "default" : "secondary"}>
                        {status}
                    </Badge>
                );
            },
        },
        {
            id: "actions",
            cell: ({ row }) => {
                return (
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                                <span className="sr-only">Open menu</span>
                                <MoreHorizontal className="h-4 w-4" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuItem>
                                <Pencil className="mr-2 h-4 w-4" /> Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-red-600">
                                <Trash className="mr-2 h-4 w-4" /> Delete
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                );
            },
        },
    ];

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">About Us</h1>
                    <p className="text-muted-foreground">Manage company information sections.</p>
                </div>
                <Button>
                    <Plus className="mr-2 h-4 w-4" /> Add Section
                </Button>
            </div>

            <DataTable columns={columns} data={data} searchKey="title" />
        </div>
    );
}
