"use client";

import { AlertCircle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useMemo } from "react";

interface YouTubeEmbedPreviewProps {
    url: string;
}

export function getYouTubeId(url: string): string | null {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
}

export function YouTubeEmbedPreview({ url }: YouTubeEmbedPreviewProps) {
    const videoId = useMemo(() => getYouTubeId(url), [url]);

    if (!url) return null;

    if (!videoId) {
        return (
            <Alert variant="destructive" className="mt-2">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Invalid URL</AlertTitle>
                <AlertDescription>
                    Please enter a valid YouTube URL (e.g., https://www.youtube.com/watch?v=...)
                </AlertDescription>
            </Alert>
        );
    }

    return (
        <div className="relative aspect-video w-full rounded-lg overflow-hidden border bg-muted mt-4">
            <iframe
                width="100%"
                height="100%"
                src={`https://www.youtube.com/embed/${videoId}`}
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0"
            />
        </div>
    );
}
