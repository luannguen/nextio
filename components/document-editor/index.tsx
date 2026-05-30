import {
    Download,
    Maximize2,
    Minimize2,
    Moon,
    Pin,
    PinOff,
    Sun,
    Upload,
    X,
    ZoomIn,
    ZoomOut,
} from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { Rnd } from "react-rnd"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { DocumentEditor } from "./editor"

interface DocumentEditorModalProps {
    open: boolean
    onOpenChange: (open: boolean) => void
}

export function DocumentEditorModal({
    open,
    onOpenChange,
}: DocumentEditorModalProps) {
    const [file, setFile] = useState<File | null>(null)

    // Window state
    const [isPinned, setIsPinned] = useState(false)
    const [isFullscreen, setIsFullscreen] = useState(false)
    const [zoom, setZoom] = useState(1)
    const [theme, setTheme] = useState<"light" | "dark">("light")

    const fileInputRef = useRef<HTMLInputElement>(null)
    const rndRef = useRef<any>(null)
    const editorRef = useRef<any>(null)

    useEffect(() => {
        if (typeof window !== "undefined") {
            const savedTheme = localStorage.getItem("doc-editor-theme")
            if (savedTheme === "dark" || savedTheme === "light") {
                setTheme(savedTheme)
            }
        }
    }, [])

    const toggleTheme = () => {
        const newTheme = theme === "light" ? "dark" : "light"
        setTheme(newTheme)
        localStorage.setItem("doc-editor-theme", newTheme)
    }

    if (!open) return null

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (!file) return

        if (file.name.endsWith(".docx")) {
            setFile(file)
            toast.success("Document loaded successfully")
        } else {
            toast.error("Unsupported file type. Please upload .docx")
        }

        if (fileInputRef.current) {
            fileInputRef.current.value = ""
        }
    }

    const handleExport = async () => {
        if (!editorRef.current) {
            toast.error("Editor not initialized")
            return
        }
        try {
            toast.info("Exporting document...")
            const buffer = await editorRef.current.save()
            if (buffer) {
                const blob = new Blob([buffer], {
                    type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
                })
                const url = URL.createObjectURL(blob)
                const a = document.createElement("a")
                a.href = url
                a.download = file?.name || "document.docx"
                a.click()
                URL.revokeObjectURL(url)
                toast.success("Document exported successfully")
            }
        } catch (err) {
            toast.error("Failed to export document")
            console.error(err)
        }
    }

    return (
        <div className="fixed inset-0 pointer-events-none z-50">
            {/* Backdrop if not pinned */}
            {!isPinned && !isFullscreen && (
                <div
                    className="absolute inset-0 bg-background/80 backdrop-blur-sm pointer-events-auto"
                    onClick={() => onOpenChange(false)}
                />
            )}

            <Rnd
                ref={rndRef}
                default={{
                    x:
                        typeof window !== "undefined"
                            ? window.innerWidth / 2 - 400
                            : 0,
                    y:
                        typeof window !== "undefined"
                            ? window.innerHeight / 2 - 300
                            : 0,
                    width: 800,
                    height: 600,
                }}
                minWidth={400}
                minHeight={300}
                bounds="window"
                dragHandleClassName="drag-handle"
                className={`pointer-events-auto flex flex-col bg-background border border-border shadow-2xl rounded-xl overflow-hidden ${
                    isFullscreen
                        ? "!w-full !h-full !transform-none !inset-0 !rounded-none"
                        : ""
                }`}
                disableDragging={isFullscreen}
                enableResizing={!isFullscreen}
                style={
                    isFullscreen
                        ? {
                              position: "fixed",
                              top: 0,
                              left: 0,
                              right: 0,
                              bottom: 0,
                          }
                        : {}
                }
            >
                <div className="drag-handle flex items-center justify-between p-2 border-b border-border bg-muted/30 cursor-move select-none">
                    <div className="flex items-center gap-2 pl-2">
                        <span className="font-semibold text-sm">
                            Document Editor
                        </span>
                        <span className="text-xs text-muted-foreground truncate max-w-[200px]">
                            {file ? file.name : "document.docx"}
                        </span>
                    </div>

                    <div className="flex items-center gap-1 cursor-default">
                        <input
                            type="file"
                            ref={fileInputRef}
                            className="hidden"
                            accept=".docx,.txt"
                            onChange={handleFileUpload}
                        />

                        <div className="w-px h-4 bg-border mx-1" />

                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7"
                            onClick={toggleTheme}
                            title="Toggle Theme"
                        >
                            {theme === "light" ? (
                                <Moon className="w-3.5 h-3.5" />
                            ) : (
                                <Sun className="w-3.5 h-3.5" />
                            )}
                        </Button>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7"
                            onClick={() => fileInputRef.current?.click()}
                            title="Open Document"
                        >
                            <Upload className="w-3.5 h-3.5" />
                        </Button>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7"
                            onClick={handleExport}
                            title="Export as .docx"
                        >
                            <Download className="w-3.5 h-3.5" />
                        </Button>

                        <div className="w-px h-4 bg-border mx-1" />

                        <Button
                            variant="ghost"
                            size="icon"
                            className={`h-7 w-7 ${isPinned ? "bg-muted" : ""}`}
                            onClick={() => setIsPinned(!isPinned)}
                            title={
                                isPinned
                                    ? "Unpin Window"
                                    : "Pin Window (Keep on top)"
                            }
                        >
                            {isPinned ? (
                                <PinOff className="w-3.5 h-3.5" />
                            ) : (
                                <Pin className="w-3.5 h-3.5" />
                            )}
                        </Button>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7"
                            onClick={() => setIsFullscreen(!isFullscreen)}
                            title="Toggle Fullscreen"
                        >
                            {isFullscreen ? (
                                <Minimize2 className="w-3.5 h-3.5" />
                            ) : (
                                <Maximize2 className="w-3.5 h-3.5" />
                            )}
                        </Button>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7 hover:bg-destructive hover:text-destructive-foreground"
                            onClick={() => onOpenChange(false)}
                            title="Close"
                        >
                            <X className="w-3.5 h-3.5" />
                        </Button>
                    </div>
                </div>

                <div className="flex-1 overflow-hidden flex flex-col min-h-0">
                    <DocumentEditor ref={editorRef} file={file} theme={theme} />
                </div>
            </Rnd>
        </div>
    )
}
