"use client";

import { useEffect, useState, use } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { RichTextEditor } from "@/components/shared/RichTextEditor";
import { ImageUploadPreview } from "@/components/shared/ImageUploadPreview";
import { ChevronLeft, Loader2, Eye, Save } from "lucide-react";
import Link from "next/link";
import { mockServices } from "@/lib/mock-data";
import { Service, Status } from "@/types";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function ServiceEditPage({ params }: { params: Promise<{ id: string }> }) {
    const router = useRouter();
    const { id } = use(params);
    const isNew = id === "new";
    const [isLoading, setIsLoading] = useState(false);
    const [isPreviewOpen, setIsPreviewOpen] = useState(false);
    const [previewLang, setPreviewLang] = useState<"en" | "la">("en");

    const [formData, setFormData] = useState<Partial<Service>>({
        title: "",
        title_la: "",
        slug: "",
        status: "draft",
        description: "",
        description_la: "",
    });

    useEffect(() => {
        if (!isNew) {
            const service = mockServices.find(s => s.id === id);
            if (service) {
                setFormData(service);
            }
        }
    }, [id, isNew]);

    const handleSave = async () => {
        setIsLoading(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        setIsLoading(false);
        router.push("/services");
    };

    return (
        <div className="space-y-6 max-w-5xl mx-auto pb-10">
            <div className="flex flex-col md:flex-row md:items-center gap-4">
                <div className="flex items-center gap-4 flex-1">
                    <Button variant="outline" size="icon" asChild className="shrink-0">
                        <Link href="/services">
                            <ChevronLeft className="h-4 w-4" />
                        </Link>
                    </Button>
                    <div className="flex-1 min-w-0">
                        <h1 className="text-xl md:text-2xl font-bold tracking-tight truncate">
                            {isNew ? "Create Service" : "Edit Service"}
                        </h1>
                        <p className="text-muted-foreground text-sm truncate">
                            {isNew ? "Add a new service offering" : `Editing: ${formData.title}`}
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-2 w-full md:w-auto">
                    <Dialog open={isPreviewOpen} onOpenChange={setIsPreviewOpen}>
                        <DialogTrigger asChild>
                            <Button variant="outline" className="flex-1 md:flex-none">
                                <Eye className="mr-2 h-4 w-4" /> Preview
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-4xl max-h-[90vh] w-[95vw]">
                            <DialogHeader>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <DialogTitle>Preview Service</DialogTitle>
                                        <DialogDescription>
                                            This is how the service page will appear to visitors.
                                        </DialogDescription>
                                    </div>
                                    <div className="flex items-center gap-1 bg-muted p-1 rounded-md mr-8">
                                        <Button
                                            variant={previewLang === 'en' ? 'default' : 'ghost'}
                                            size="sm"
                                            onClick={() => setPreviewLang('en')}
                                            className="h-7 text-xs"
                                        >
                                            English
                                        </Button>
                                        <Button
                                            variant={previewLang === 'la' ? 'default' : 'ghost'}
                                            size="sm"
                                            onClick={() => setPreviewLang('la')}
                                            className="h-7 text-xs"
                                        >
                                            Lao
                                        </Button>
                                    </div>
                                </div>
                            </DialogHeader>
                            <ScrollArea className="h-[60vh] md:h-[70vh] w-full rounded-md border p-4 bg-background">
                                <div className="max-w-3xl mx-auto space-y-6">
                                    <div className="space-y-4 text-center border-b pb-8">
                                        <h1 className="text-2xl md:text-4xl font-bold tracking-tight lg:text-5xl break-words">
                                            {previewLang === 'en' ? (formData.title || "Untitled Service") : (formData.title_la || "ບໍ່ມີຫົວຂໍ້")}
                                        </h1>
                                        <p className="text-muted-foreground break-all">
                                            /services/{formData.slug || "url-slug"}
                                        </p>
                                    </div>
                                    <div className="prose prose-sm md:prose-lg dark:prose-invert mx-auto max-w-none">
                                        {previewLang === 'en' ? (
                                            formData.description ? (
                                                <div dangerouslySetInnerHTML={{ __html: formData.description }} />
                                            ) : (
                                                <p className="text-muted-foreground italic text-center">No content added yet.</p>
                                            )
                                        ) : (
                                            formData.description_la ? (
                                                <div dangerouslySetInnerHTML={{ __html: formData.description_la }} />
                                            ) : (
                                                <p className="text-muted-foreground italic text-center">ຍັງບໍ່ມີເນື້ອຫາເທື່ອ.</p>
                                            )
                                        )}
                                    </div>
                                </div>
                            </ScrollArea>
                        </DialogContent>
                    </Dialog>

                    <Button onClick={handleSave} disabled={isLoading} className="flex-1 md:flex-none">
                        {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        <Save className="mr-2 h-4 w-4" /> Save
                    </Button>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
                <div className="md:col-span-2 space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Service Information</CardTitle>
                            <CardDescription>
                                Manage content in multiple languages.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <Tabs defaultValue="en" className="w-full">
                                <TabsList className="grid w-full grid-cols-2 mb-4">
                                    <TabsTrigger value="en">English 🇺🇸</TabsTrigger>
                                    <TabsTrigger value="la">Lao 🇱</TabsTrigger>
                                </TabsList>
                                <TabsContent value="en" className="space-y-4">
                                    <div className="grid gap-2">
                                        <Label>Service Name (EN)</Label>
                                        <Input
                                            value={formData.title}
                                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                            placeholder="e.g. Web Development"
                                        />
                                    </div>
                                    <div className="grid gap-2">
                                        <Label>Description / Content (EN)</Label>
                                        <RichTextEditor
                                            value={formData.description || ''}
                                            onChange={(val) => setFormData({ ...formData, description: val })}
                                        />
                                    </div>
                                    <div className="grid gap-2">
                                        <Label>Key Details / Features (EN)</Label>
                                        <div className="space-y-2">
                                            {formData.details?.map((detail, index) => (
                                                <div key={index} className="flex gap-2">
                                                    <Input
                                                        value={detail}
                                                        onChange={(e) => {
                                                            const newDetails = [...(formData.details || [])];
                                                            newDetails[index] = e.target.value;
                                                            setFormData({ ...formData, details: newDetails });
                                                        }}
                                                    />
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        onClick={() => {
                                                            const newDetails = [...(formData.details || [])];
                                                            newDetails.splice(index, 1);
                                                            setFormData({ ...formData, details: newDetails });
                                                        }}
                                                    >
                                                        &times;
                                                    </Button>
                                                </div>
                                            ))}
                                            <Button
                                                type="button"
                                                variant="outline"
                                                size="sm"
                                                onClick={() => setFormData({ ...formData, details: [...(formData.details || []), ""] })}
                                            >
                                                + Add Detail
                                            </Button>
                                        </div>
                                    </div>
                                </TabsContent>
                                <TabsContent value="la" className="space-y-4">
                                    <div className="grid gap-2">
                                        <Label>Service Name (Lao)</Label>
                                        <Input
                                            value={formData.title_la || ''}
                                            onChange={(e) => setFormData({ ...formData, title_la: e.target.value })}
                                            placeholder="ຕົວຢ່າງ: ການພັດທະນາເວັບໄຊ"
                                        />
                                    </div>
                                    <div className="grid gap-2">
                                        <Label>Description / Content (Lao)</Label>
                                        <RichTextEditor
                                            value={formData.description_la || ''}
                                            onChange={(val) => setFormData({ ...formData, description_la: val })}
                                        />
                                    </div>
                                    <div className="grid gap-2">
                                        <Label>Key Details / Features (Lao)</Label>
                                        <div className="space-y-2">
                                            {formData.details_la?.map((detail, index) => (
                                                <div key={index} className="flex gap-2">
                                                    <Input
                                                        value={detail}
                                                        onChange={(e) => {
                                                            const newDetails = [...(formData.details_la || [])];
                                                            newDetails[index] = e.target.value;
                                                            setFormData({ ...formData, details_la: newDetails });
                                                        }}
                                                    />
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        onClick={() => {
                                                            const newDetails = [...(formData.details_la || [])];
                                                            newDetails.splice(index, 1);
                                                            setFormData({ ...formData, details_la: newDetails });
                                                        }}
                                                    >
                                                        &times;
                                                    </Button>
                                                </div>
                                            ))}
                                            <Button
                                                type="button"
                                                variant="outline"
                                                size="sm"
                                                onClick={() => setFormData({ ...formData, details_la: [...(formData.details_la || []), ""] })}
                                            >
                                                + Add Detail
                                            </Button>
                                        </div>
                                    </div>
                                </TabsContent>
                            </Tabs>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Common Details</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid gap-2">
                                <Label>Slug (URL)</Label>
                                <Input
                                    value={formData.slug}
                                    onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                                    placeholder="e.g. web-development"
                                />
                                <p className="text-xs text-muted-foreground">The URL slug is shared across languages.</p>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Settings</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid gap-2">
                                <Label>Status</Label>
                                <Select
                                    value={formData.status}
                                    onValueChange={(val: any) => setFormData({ ...formData, status: val })}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select status" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="draft">Draft</SelectItem>
                                        <SelectItem value="published">Published</SelectItem>
                                        <SelectItem value="archived">Archived</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="grid gap-2">
                                <Label>Tags</Label>
                                <div className="flex flex-wrap gap-2 mb-2">
                                    {formData.tags?.map((tag, index) => (
                                        <span key={index} className="bg-primary/10 text-primary text-xs px-2 py-1 rounded-full flex items-center gap-1">
                                            {tag}
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    const newTags = [...(formData.tags || [])];
                                                    newTags.splice(index, 1);
                                                    setFormData({ ...formData, tags: newTags });
                                                }}
                                                className="hover:text-destructive"
                                            >
                                                &times;
                                            </button>
                                        </span>
                                    ))}
                                </div>
                                <Input
                                    placeholder="Type tag and press Enter"
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') {
                                            e.preventDefault();
                                            const val = (e.currentTarget as HTMLInputElement).value.trim();
                                            if (val && !formData.tags?.includes(val)) {
                                                setFormData({ ...formData, tags: [...(formData.tags || []), val] });
                                                (e.currentTarget as HTMLInputElement).value = '';
                                            }
                                        }
                                    }}
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label>Cover Image</Label>
                                <ImageUploadPreview
                                    value={typeof formData.status === 'string' && formData.status === 'published' ? '/placeholder.png' : ''} // Mock simulation
                                    onChange={(val: string) => console.log("Image set to:", val)}
                                />
                                {/* Note: In real app, bind this to actual field like formData.coverImage */}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
