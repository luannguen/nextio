import { DocxEditor, type DocxEditorRef } from "@eigenpal/docx-js-editor"
import "@eigenpal/docx-js-editor/styles.css"
import { forwardRef } from "react"

interface EditorProps {
    file: File | null
    theme?: "light" | "dark"
}

export const DocumentEditor = forwardRef<DocxEditorRef, EditorProps>(
    ({ file, theme = "light" }, ref) => {
        if (!file) {
            return (
                <div className="flex items-center justify-center h-full text-muted-foreground">
                    Start typing or upload a document (.docx)...
                </div>
            )
        }

        return (
            <div
                className={`flex-1 flex flex-col min-h-0 ${theme === "dark" ? "dark-theme-override" : ""}`}
            >
                <DocxEditor
                    ref={ref}
                    documentBuffer={file}
                    showToolbar={true}
                    showZoomControl={true}
                    showMarginGuides={true}
                    showOutline={true}
                    className="flex-1 min-h-0 overflow-hidden"
                    style={{ width: "100%", height: "100%" }}
                    onSave={(buffer) => {
                        const blob = new Blob([buffer], {
                            type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
                        })
                        const url = URL.createObjectURL(blob)
                        const a = document.createElement("a")
                        a.href = url
                        a.download = file?.name || "document.docx"
                        a.click()
                        URL.revokeObjectURL(url)
                    }}
                />
            </div>
        )
    },
)
DocumentEditor.displayName = "DocumentEditor"
