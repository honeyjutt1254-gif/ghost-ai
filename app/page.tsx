"use client"

import { useState } from "react"
import { EditorNavbar } from "@/components/editor/editor-navbar"
import { ProjectSidebar } from "@/components/editor/project-sidebar"

export default function Home() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  return (
    <main className="relative min-h-screen bg-background text-foreground">
      <ProjectSidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      <div className="flex min-h-screen flex-col">
        <EditorNavbar
          isSidebarOpen={isSidebarOpen}
          onToggleSidebar={() => setIsSidebarOpen((value) => !value)}
        />

        <div className="flex-1 p-6">
          <div className="mx-auto max-w-6xl rounded-3xl border border-border bg-card/80 p-8 shadow-2xl shadow-black/10">
            <h1 className="text-3xl font-semibold">Editor shell</h1>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-muted-foreground">
              The project sidebar opens as an overlay from the left and does not push page content. The top navbar includes a sidebar toggle button and a centered shell label.
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}
