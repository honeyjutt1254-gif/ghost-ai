"use client"

import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plus, XIcon } from "lucide-react"

type ProjectSidebarProps = {
  isOpen: boolean
  onClose: () => void
}

export function ProjectSidebar({ isOpen, onClose }: ProjectSidebarProps) {
  return (
    <aside
      className={
        "fixed inset-y-0 left-0 z-50 w-[min(360px,100%)] transform overflow-hidden bg-background/95 shadow-2xl shadow-black/30 border-r border-border transition duration-300 ease-out " +
        (isOpen ? "translate-x-0" : "-translate-x-full")
      }
    >
      <div className="flex h-16 items-center justify-between border-b border-border px-4">
        <div>
          <p className="text-sm font-semibold">Projects</p>
          <p className="text-xs text-muted-foreground">Browse and manage your work</p>
        </div>
        <Button variant="ghost" size="icon" onClick={onClose} aria-label="Close sidebar">
          <XIcon />
        </Button>
      </div>

      <div className="flex h-[calc(100%-8rem)] flex-col overflow-hidden">
        <Tabs defaultValue="my-projects" className="flex-1">
          <TabsList className="bg-muted/70 p-1">
            <TabsTrigger value="my-projects">My projects</TabsTrigger>
            <TabsTrigger value="shared">Shared</TabsTrigger>
          </TabsList>

          <div className="flex-1 overflow-auto p-4">
            <TabsContent value="my-projects" className="h-full">
              <div className="flex h-full flex-col items-center justify-center gap-2 rounded-3xl border border-dashed border-border/70 bg-muted/30 p-6 text-center">
                <p className="text-sm font-semibold">No saved projects yet</p>
                <p className="text-sm text-muted-foreground">Create a project to get started.</p>
              </div>
            </TabsContent>

            <TabsContent value="shared" className="h-full">
              <div className="flex h-full flex-col items-center justify-center gap-2 rounded-3xl border border-dashed border-border/70 bg-muted/30 p-6 text-center">
                <p className="text-sm font-semibold">No shared projects yet</p>
                <p className="text-sm text-muted-foreground">Shared projects will appear here.</p>
              </div>
            </TabsContent>
          </div>
        </Tabs>
      </div>

      <div className="border-t border-border p-4">
        <Button variant="secondary" className="w-full">
          <Plus className="mr-2" />
          New Project
        </Button>
      </div>
    </aside>
  )
}
