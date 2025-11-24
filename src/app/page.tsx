"use client"

import { useState } from "react"
import { Moon, Sun, Folder, ChevronRight, Upload } from "lucide-react"
import { Button } from "~/components/ui/button"

interface FolderItem {
  id: string
  name: string
}

const sampleFolders: Record<string, FolderItem[]> = {
  root: [
    { id: "1", name: "Projects" },
    { id: "2", name: "Documents" },
    { id: "3", name: "Downloads" },
    { id: "4", name: "Archive" },
  ],
  "1": [
    { id: "1-1", name: "Web Development" },
    { id: "1-2", name: "Mobile Apps" },
    { id: "1-3", name: "Design" },
  ],
  "2": [
    { id: "2-1", name: "Contracts" },
    { id: "2-2", name: "Reports" },
  ],
  "3": [
    { id: "3-1", name: "2024" },
    { id: "3-2", name: "2023" },
  ],
}

export default function GoogleDrive() {
  const [isDark, setIsDark] = useState(true)
  const [breadcrumbPath, setBreadcrumbPath] = useState<{ id: string; name: string }[]>([
    { id: "root", name: "My Drive" },
  ])

  const toggleTheme = () => {
    setIsDark(!isDark)
    if (isDark) {
      document.documentElement.classList.remove("dark")
    } else {
      document.documentElement.classList.add("dark")
    }
  }

  const handleFolderClick = (folderId: string, folderName: string) => {
    setBreadcrumbPath([...breadcrumbPath, { id: folderId, name: folderName }])
  }

  const handleBreadcrumbClick = (index: number) => {
    setBreadcrumbPath(breadcrumbPath.slice(0, index + 1))
  }

  const handleUpload = () => {
    alert("Upload functionality would be implemented here")
  }

  const currentFolderId = breadcrumbPath[breadcrumbPath.length - 1].id
  const currentFolders = sampleFolders[currentFolderId] || []

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors">
      {/* Header */}
      <header className="border-b border-border bg-card sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold">Drive</h1>
          <Button variant="ghost" size="icon" onClick={toggleTheme} className="text-foreground hover:bg-muted">
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </Button>
        </div>
      </header>

      {/* Breadcrumb Navigation */}
      <div className="border-b border-border bg-card/50">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
          <nav className="flex items-center gap-2 text-sm flex-wrap">
            {breadcrumbPath.map((crumb, index) => (
              <div key={crumb.id} className="flex items-center gap-2">
                <div
                  onClick={() => handleBreadcrumbClick(index)}
                  className="px-3 py-1.5 rounded-md bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-200 hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors cursor-pointer font-medium"
                >
                  {crumb.name}
                </div>
                {index < breadcrumbPath.length - 1 && <ChevronRight className="w-4 h-4 text-muted-foreground" />}
              </div>
            ))}
          </nav>
          {/* added upload button to breadcrumb navigation */}
          <Button
            onClick={handleUpload}
            variant="default"
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white"
          >
            <Upload className="w-4 h-4" />
            Upload
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div>
          <h2 className="text-lg font-semibold mb-6">{breadcrumbPath[breadcrumbPath.length - 1].name}</h2>
          {currentFolders.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {currentFolders.map((folder) => (
                <div
                  key={folder.id}
                  onClick={() => handleFolderClick(folder.id, folder.name)}
                  className="group p-4 rounded-lg bg-card border border-border hover:bg-muted transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <Folder className="w-8 h-8 text-accent flex-shrink-0" />
                    <span className="font-medium text-sm truncate group-hover:text-accent transition-colors">
                      {folder.name}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">This folder is empty</p>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
