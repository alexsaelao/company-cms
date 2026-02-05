"use client";

import { useEditor, EditorContent } from '@tiptap/react'
import { useState } from 'react'
import { BubbleMenu } from '@tiptap/react/menus'
import StarterKit from '@tiptap/starter-kit'
import Link from '@tiptap/extension-link'
import Image from '@tiptap/extension-image'
import Youtube from '@tiptap/extension-youtube'
import BubbleMenuExtension from '@tiptap/extension-bubble-menu'
import { mergeAttributes } from '@tiptap/core'

const CustomImage = Image.extend({
    addAttributes() {
        return {
            ...this.parent?.(),
            style: {
                default: null,
                parseHTML: (element) => element.getAttribute('style'),
                renderHTML: (attributes) => {
                    if (!attributes.style) {
                        return {}
                    }
                    return { style: attributes.style }
                },
            },
        }
    },
})
import { Button } from '@/components/ui/button'
import {
    Bold,
    Italic,
    List,
    ListOrdered,
    Quote,
    Redo,
    Strikethrough,
    Undo,
    Link as LinkIcon,
    Image as ImageIcon,
    Code,
    Video,
    AlignLeft,
    AlignCenter,
    AlignRight
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface RichTextEditorProps {
    value: string
    onChange: (value: string) => void
}

export function RichTextEditor({ value, onChange }: RichTextEditorProps) {
    const [isSourceMode, setIsSourceMode] = useState(false);
    const editor = useEditor({
        immediatelyRender: false,
        extensions: [
            StarterKit,
            Link.configure({
                openOnClick: false,
            }),
            CustomImage.configure({
                allowBase64: true,
                inline: true,
            }),
            Youtube.configure({
                controls: false,
            }),
            BubbleMenuExtension,
        ],
        content: value,
        editorProps: {
            attributes: {
                className: 'prose prose-sm sm:prose lg:prose-lg xl:prose-xl focus:outline-none min-h-[200px] p-4',
            },
        },
        onUpdate: ({ editor }) => {
            if (!isSourceMode) {
                onChange(editor.getHTML())
            }
        },
    })

    // Update editor content if value changes externally (and not in source mode)
    // Be careful with loops, but for simple use cases this ensures sync
    /* 
    useEffect(() => {
        if (editor && value !== editor.getHTML()) {
            editor.commands.setContent(value);
        }
    }, [value, editor]);
    */

    if (!editor) {
        return null
    }

    return (
        <div className="border rounded-md overflow-hidden bg-background">
            <div className="border-b bg-muted/50 p-2 flex flex-wrap gap-1">
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => editor.chain().focus().toggleBold().run()}
                    disabled={isSourceMode}
                    className={cn(editor.isActive('bold') && "bg-muted")}
                    type="button"
                >
                    <Bold className="h-4 w-4" />
                </Button>
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => editor.chain().focus().toggleItalic().run()}
                    disabled={isSourceMode}
                    className={cn(editor.isActive('italic') && "bg-muted")}
                    type="button"
                >
                    <Italic className="h-4 w-4" />
                </Button>
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => editor.chain().focus().toggleStrike().run()}
                    disabled={isSourceMode}
                    className={cn(editor.isActive('strike') && "bg-muted")}
                    type="button"
                >
                    <Strikethrough className="h-4 w-4" />
                </Button>
                <div className="w-px h-6 bg-border mx-1 my-auto" />
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => editor.chain().focus().toggleBulletList().run()}
                    disabled={isSourceMode}
                    className={cn(editor.isActive('bulletList') && "bg-muted")}
                    type="button"
                >
                    <List className="h-4 w-4" />
                </Button>
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => editor.chain().focus().toggleOrderedList().run()}
                    disabled={isSourceMode}
                    className={cn(editor.isActive('orderedList') && "bg-muted")}
                    type="button"
                >
                    <ListOrdered className="h-4 w-4" />
                </Button>
                <div className="w-px h-6 bg-border mx-1 my-auto" />
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => editor.chain().focus().toggleBlockquote().run()}
                    disabled={isSourceMode}
                    className={cn(editor.isActive('blockquote') && "bg-muted")}
                    type="button"
                >
                    <Quote className="h-4 w-4" />
                </Button>
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                        setIsSourceMode(!isSourceMode);
                        // Using setTimeout to allow state update to render textarea/editor
                        // If switching back to editor, we might need to sync content if we were in source mode
                        if (isSourceMode) {
                            // Switching FROM source mode TO editor
                            // Content is already in 'value' prop (via textarea onChange)
                            editor.commands.setContent(value);
                        }
                    }}
                    className={cn(isSourceMode && "bg-muted text-primary")}
                    type="button"
                    title="Toggle HTML Source Code"
                >
                    <Code className="h-4 w-4" />
                </Button>
                <div className="w-px h-6 bg-border mx-1 my-auto" />
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                        const previousUrl = editor.getAttributes('link').href
                        const url = window.prompt('URL', previousUrl)
                        if (url === null) {
                            return
                        }
                        if (url === '') {
                            editor.chain().focus().extendMarkRange('link').unsetLink().run()
                            return
                        }
                        editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run()
                    }}
                    disabled={isSourceMode}
                    className={cn(editor.isActive('link') && "bg-muted")}
                    type="button"
                >
                    <LinkIcon className="h-4 w-4" />
                </Button>
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                        const input = document.createElement('input')
                        input.type = 'file'
                        input.accept = 'image/*'
                        input.onchange = async (e) => {
                            const file = (e.target as HTMLInputElement).files?.[0]
                            if (file) {
                                // Simulate upload
                                const reader = new FileReader();
                                reader.onload = (e) => {
                                    const src = e.target?.result as string;
                                    editor.chain().focus().setImage({ src }).run()
                                };
                                reader.readAsDataURL(file);
                            }
                        }
                        input.click()
                    }}
                    disabled={isSourceMode}
                    type="button"
                >
                    <ImageIcon className="h-4 w-4" />
                </Button>
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                        const url = window.prompt('YouTube URL')
                        if (url) {
                            editor.chain().focus().setYoutubeVideo({ src: url }).run()
                        }
                    }}
                    disabled={isSourceMode}
                    type="button"
                >
                    <Video className="h-4 w-4" />
                </Button>
                <div className="w-px h-6 bg-border mx-1 my-auto" />
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => editor.chain().focus().undo().run()}
                    disabled={isSourceMode}
                    type="button"
                >
                    <Undo className="h-4 w-4" />
                </Button>
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => editor.chain().focus().redo().run()}
                    disabled={isSourceMode}
                    type="button"
                >
                    <Redo className="h-4 w-4" />
                </Button>
            </div>

            {isSourceMode ? (
                <textarea
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    className="w-full min-h-[200px] p-4 font-mono text-sm bg-muted/20 focus:outline-none resize-y"
                    spellCheck={false}
                />
            ) : (
                <EditorContent editor={editor} className="min-h-[200px]" />
            )}

            {editor && !isSourceMode && (
                <BubbleMenu
                    editor={editor}
                    shouldShow={({ editor }) => editor.isActive('image')}
                    className="flex items-center gap-1 p-1 rounded-md border bg-background shadow-md overflow-hidden"
                >
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                            const currentStyle = editor.getAttributes('image').style || '';
                            // Remove existing display/float/margin
                            let newStyle = currentStyle.replace(/float:\s*[^;]+;?/g, '').replace(/margin[^;]+;?/g, '').replace(/display:\s*[^;]+;?/g, '');
                            newStyle += 'float: left; margin-right: 1rem;';
                            editor.chain().focus().updateAttributes('image', { style: newStyle }).run();
                        }}
                        className="h-8 w-8 p-0"
                        title="Align Left"
                        type="button"
                    >
                        <AlignLeft className="h-4 w-4" />
                    </Button>
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                            const currentStyle = editor.getAttributes('image').style || '';
                            let newStyle = currentStyle.replace(/float:\s*[^;]+;?/g, '').replace(/margin[^;]+;?/g, '').replace(/display:\s*[^;]+;?/g, '');
                            newStyle += 'display: block; margin: 0 auto;';
                            editor.chain().focus().updateAttributes('image', { style: newStyle }).run();
                        }}
                        className="h-8 w-8 p-0"
                        title="Align Center"
                        type="button"
                    >
                        <AlignCenter className="h-4 w-4" />
                    </Button>
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                            const currentStyle = editor.getAttributes('image').style || '';
                            let newStyle = currentStyle.replace(/float:\s*[^;]+;?/g, '').replace(/margin[^;]+;?/g, '').replace(/display:\s*[^;]+;?/g, '');
                            newStyle += 'float: right; margin-left: 1rem;';
                            editor.chain().focus().updateAttributes('image', { style: newStyle }).run();
                        }}
                        className="h-8 w-8 p-0"
                        title="Align Right"
                        type="button"
                    >
                        <AlignRight className="h-4 w-4" />
                    </Button>
                    <div className="w-px h-4 bg-border mx-1" />
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                            const currentStyle = editor.getAttributes('image').style || '';
                            // Remove existing width / height
                            let newStyle = currentStyle.replace(/width:\s*[^;]+;?/g, '').replace(/height:\s*[^;]+;?/g, '');
                            newStyle += 'width: 25%; height: auto;';
                            editor.chain().focus().updateAttributes('image', { style: newStyle }).run();
                        }}
                        className="h-8 px-2 text-xs"
                        type="button"
                    >
                        25%
                    </Button>
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                            const currentStyle = editor.getAttributes('image').style || '';
                            let newStyle = currentStyle.replace(/width:\s*[^;]+;?/g, '').replace(/height:\s*[^;]+;?/g, '');
                            newStyle += 'width: 50%; height: auto;';
                            editor.chain().focus().updateAttributes('image', { style: newStyle }).run();
                        }}
                        className="h-8 px-2 text-xs"
                        type="button"
                    >
                        50%
                    </Button>
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                            const currentStyle = editor.getAttributes('image').style || '';
                            let newStyle = currentStyle.replace(/width:\s*[^;]+;?/g, '').replace(/height:\s*[^;]+;?/g, '');
                            newStyle += 'width: 100%; height: auto;';
                            editor.chain().focus().updateAttributes('image', { style: newStyle }).run();
                        }}
                        className="h-8 px-2 text-xs"
                        type="button"
                    >
                        100%
                    </Button>
                </BubbleMenu>
            )}
        </div>
    )
}
