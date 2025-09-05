"use client"

import { useState } from "react"
import { Share2, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ShareModal } from "@/components/ShareFunction"
import Link from "next/link"
import Image from "next/image"

interface PageHeaderProps {
  eventId?: string | number
  eventTitle?: string
}

export default function PageHeader({ eventId, eventTitle }: PageHeaderProps) {
  const [isShareOpen, setIsShareOpen] = useState(false)
  const [isFavorite, setIsFavorite] = useState(false)

  const toggleFavorite = () => {
    setIsFavorite(!isFavorite)
  }

  return (
    <>
      <header className="border-b border-blue-200/50 bg-white/80 backdrop-blur-sm sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                {/* Logo */}
                <Link href="/" className="flex items-center space-x-2">
                  <Image src="/logo.png" alt="SajhaMela Logo" width={60} height={60} />
                  <span className="text-xl font-bold text-blue-500"
                    style={{ fontFamily: 'Rosmatika, sans-serif' }}>
                    SajhaMela
                  </span>
                </Link>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button onClick={() => setIsShareOpen(true)} variant="outline" size="sm" className="border-blue-300 text-blue-700 bg-white/80 hover:bg-blue-50 cursor-pointer">
                <Share2 className="w-4 h-4 mr-2"/>
                Share
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={toggleFavorite}
                className={`border-blue-300 bg-white/80 transition-all duration-300 cursor-pointer ${isFavorite ? 'border-red-300 text-red-600 hover:bg-red-50' : 'text-blue-700 hover:bg-blue-50'}`}>
                <Heart className="w-4 h-4"
                fill={isFavorite ? "red" : "none"} 
                />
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