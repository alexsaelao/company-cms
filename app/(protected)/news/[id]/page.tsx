"use client";

import { useEffect, useState, use } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RichTextEditor } from "@/components/shared/RichTextEditor";
import { YouTubeEmbedPreview } from "@/components/shared/YouTubeEmbedPreview";
import { ChevronLeft, Save, Loader2, Eye } from "lucide-react";
import Link from "next/link";
import { mockNews } from "@/lib/mock-data";
import { News } from "@/types";

export default function NewsEditPage({ params }: { params: Promise<{ id: string }> }) {
    const router = useRouter();
    const { id } = use(params);
    const isNew = id === "new";
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState<Partial<News>>({
        title: "",
        slug: "",
        category: "",
        status: "draft",
        content: "",
        youtubeUrl: "",
        tags: [],
    });

    // Use React.use() to unwrap params if needed in future Next.js, but standard prop works for now.
    // Actually in Next.js 15 params promise is needed, in 14 it's standard props.
    // Assuming Next.js 14+ based on prompt "App Router".
    // Keeping it simple.

    useEffect(() => {
        if (!isNew) {
            // Find mock data
            const newsItem = mockNews.find(n => n.id === id);
            if (newsItem) {
                setFormData(newsItem);
            }
        }
    }, [id, isNew]);

    const handleSave = async () => {
        setIsLoading(true);
        // Simulate save
        await new Promise(resolve => setTimeout(resolve, 1000));
        setIsLoading(false);
        router.push("/news");
    };

    return (
        <div className="space-y-6 max-w-5xl mx-auto pb-10">
            <div className="flex items-center gap-4">
                <Button variant="outline" size="icon" asChild>
                    <Link href="/news">
                        <ChevronLeft className="h-4 w-4" />
                    </Link>
                </Button>
                <div className="flex-1">
                    <h1 className="text-2xl font-bold tracking-tight">
                        {isNew ? "Create News" : "Edit News"}
                    </h1>
                    <p className="text-muted-foreground text-sm">
                        {isNew ? "Add a new article to your blog." : `Editing: ${formData.title}`}
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="outline">
                        <Eye className="mr-2 h-4 w-4" /> Preview
                    </Button>
                    <Button onClick={handleSave} disabled={isLoading}>
                        {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Save Changes
                    </Button>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
                <div className="md:col-span-2 space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Article Details</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid gap-2">
                                <Label>Title</Label>
                                <Input
                                    value={formData.title}
                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                    placeholder="Enter article title"
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label>Slug</Label>
                                <Input
                                    value={formData.slug}
                                    onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                                    placeholder="article-url-slug"
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label>Content</Label>
                                <RichTextEditor
                                    value={formData.content || ''}
                                    onChange={(val) => setFormData({ ...formData, content: val })}
                                />
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Video Content</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid gap-2">
                                <Label>YouTube URL</Label>
                                <Input
                                    value={formData.youtubeUrl || ''}
                                    onChange={(e) => setFormData({ ...formData, youtubeUrl: e.target.value })}
                                    placeholder="https://www.youtube.com/watch?v=..."
                                />
                                <p className="text-xs text-muted-foreground">
                                    Paste a YouTube link to embed a video player.
                                </p>
                            </div>
                            {formData.youtubeUrl && (
                                <YouTubeEmbedPreview url={formData.youtubeUrl} />
                            )}
                        </CardContent>
                    </Card>
                </div>

                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Publishing</CardTitle>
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
                                <Label>Category</Label>
                                <Select
                                    value={formData.category}
                                    onValueChange={(val) => setFormData({ ...formData, category: val })}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select category" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Technology">Technology</SelectItem>
                                        <SelectItem value="Finance">Finance</SelectItem>
                                        <SelectItem value="Update">Update</SelectItem>
                                        <SelectItem value="Event">Event</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="grid gap-2">
                                <Label>Featured Image</Label>
                                <div className="aspect-video bg-muted rounded-md flex items-center justify-center border-2 border-dashed cursor-pointer hover:bg-muted/80 transition-colors">
                                    <div className="text-center space-y-2">
                                        <div className="mx-auto w-10 h-10 rounded-full bg-background flex items-center justify-center border">
                                            <span className="text-muted-foreground">+</span>
                                        </div>
                                        <span className="text-xs text-muted-foreground">Upload Image</span>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
