"use client"

import { useState } from "react"
import { Share2, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ShareModal } from "@/components/ShareFunction"

interface PageHeaderProps {
  eventId?: string | number
  eventTitle?: string
}

export default function PageHeader({ eventId, eventTitle }: PageHeaderProps) {
  const [isShareOpen, setIsShareOpen] = useState(false)

  return (
    <>
      <header className="border-b border-blue-200/50 bg-white/80 backdrop-blur-sm sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-xl font-bold bg-gradient-to-r from-blue-700 to-indigo-700 bg-clip-text text-transparent">
                  Sajhamela
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button onClick={() => setIsShareOpen(true)} variant="outline" size="sm" className="border-blue-300 text-blue-700 bg-white/80 hover:bg-blue-50">
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
              <Button variant="outline" size="sm" className="border-blue-300 text-blue-700 bg-white/80 hover:bg-blue-50">
                <Heart className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Share modal */}
      <ShareModal
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
        eventTitle={eventTitle || ""}
        eventId={eventId || ""}
      />
    </>
  )
}