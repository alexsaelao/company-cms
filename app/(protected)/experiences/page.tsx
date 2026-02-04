"use client";

import { useState } from "react";
import { DataTable } from "@/components/shared/DataTable";
import { ColumnDef } from "@tanstack/react-table";
import { Experience } from "@/types";
import { mockExperiences } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, Plus, Award, Pencil, Trash } from "lucide-react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function ExperiencesPage() {
    const [data] = useState<Experience[]>(mockExperiences);

    const columns: ColumnDef<Experience>[] = [
        {
            accessorKey: "title",
            header: "Project Title",
            cell: ({ row }) => (
                <div className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded bg-muted flex items-center justify-center">
                        <Award className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <span className="font-medium">{row.getValue("title")}</span>
                </div>
            )
        },
        {
            accessorKey: "company",
            header: "Company/Partner",
        },
        {
            accessorKey: "period",
            header: "Period",
            cell: ({ row }) => <span className="font-mono text-xs">{row.getValue("period")}</span>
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
                    <h1 className="text-3xl font-bold tracking-tight">Experiences</h1>
                    <p className="text-muted-foreground">Manage work history and projects.</p>
                </div>
                <Button>
                    <Plus className="mr-2 h-4 w-4" /> Add Experience
                </Button>
            </div>

            <DataTable columns={columns} data={data} searchKey="title" />
        </div>
    );
}
