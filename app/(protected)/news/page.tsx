"use client";

import { useState } from "react";
import Link from "next/link";
import { DataTable } from "@/components/shared/DataTable";
import { ColumnDef } from "@tanstack/react-table";
import { News, Status } from "@/types";
import { mockNews } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
    MoreHorizontal,
    Pencil,
    Trash,
    Eye,
    Plus
} from "lucide-react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function NewsListPage() {
    const [data, setData] = useState<News[]>(mockNews);

    const columns: ColumnDef<News>[] = [
        {
            accessorKey: "title",
            header: "Title",
        },
        {
            accessorKey: "category",
            header: "Category",
        },
        {
            accessorKey: "status",
            header: "Status",
            cell: ({ row }) => {
                const status = row.getValue("status") as Status;
                return (
                    <Badge variant={status === "published" ? "default" : status === "draft" ? "secondary" : "outline"}>
                        {status}
                    </Badge>
                );
            },
        },
        {
            accessorKey: "publishDate",
            header: "Published",
        },
        {
            accessorKey: "viewCount",
            header: "Views",
            cell: ({ row }) => {
                return (
                    <div className="flex items-center gap-1">
                        <Eye className="h-3 w-3 text-muted-foreground" />
                        <span>{row.getValue("viewCount")}</span>
                    </div>
                )
            }
        },
        {
            id: "actions",
            cell: ({ row }) => {
                const news = row.original;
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
                            <DropdownMenuItem onClick={() => navigator.clipboard.writeText(news.id)}>
                                Copy ID
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem asChild>
                                <Link href={`/news/${news.id}`}>
                                    <Pencil className="mr-2 h-4 w-4" /> Edit
                                </Link>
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
                    <h1 className="text-3xl font-bold tracking-tight">News & Articles</h1>
                    <p className="text-muted-foreground">Manage your content and publications.</p>
                </div>
                <Button asChild>
                    <Link href="/news/new">
                        <Plus className="mr-2 h-4 w-4" /> Create News
                    </Link>
                </Button>
            </div>

            <DataTable columns={columns} data={data} searchKey="title" />
        </div>
    );
}
