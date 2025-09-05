"use client"

import { useState } from "react"
import { Copy, Download, QrCode, Check, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"

interface ShareModalProps {
  isOpen: boolean
  onClose: () => void
  eventTitle: string
  eventId: string | number
}

export function ShareModal({ isOpen, onClose, eventTitle, eventId }: ShareModalProps) {
  const [copied, setCopied] = useState(false)

  // Generate the share URL
  const shareUrl = `${typeof window !== "undefined" ? window.location.origin : ""}/events/${eventId}`

  // Generate QR code URL using qr-server.com API
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(shareUrl)}`

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error("Failed to copy link:", err)
    }
  }

  const handleDownloadQR = () => {
    const link = document.createElement("a")
    link.href = qrCodeUrl
    link.download = `${eventTitle.replace(/\s+/g, "-").toLowerCase()}-qr-code.png`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      {/* hide the built-in close button from DialogContent and use our custom button */}
      <DialogContent className="sm:max-w-md" showCloseButton={false}>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <QrCode className="w-5 h-5" />
            Share Event
          </DialogTitle>
        </DialogHeader>

        {/* custom close button positioned in the content */}
        <div className="absolute top-4 right-4">
          <Button onClick={onClose} variant="ghost" className="p-2 rounded-md bg-transparent hover:bg-slate-100">
            <X className="w-4 h-4 text-slate-700" />
            <span className="sr-only">Close</span>
          </Button>
        </div>

        <div className="space-y-6">
          {/* Share Link Section */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Event Link</label>
            <div className="flex gap-2">
              <Input value={shareUrl} readOnly className="bg-muted border-border text-sm" />
              <Button onClick={handleCopyLink} variant="outline" size="sm" className="flex-shrink-0 bg-transparent">
                {copied ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
              </Button>
            </div>
            {copied && <p className="text-sm text-green-600">Link copied to clipboard!</p>}
          </div>

          {/* QR Code Section */}
          <div className="space-y-3">
            <label className="text-sm font-medium text-foreground">QR Code</label>
            <div className="flex flex-col items-center space-y-4">
              <div className="bg-white p-4 rounded-lg border">
                <img src={qrCodeUrl || "/placeholder.svg"} alt="QR Code for event" className="w-48 h-48" />
              </div>
              <Button onClick={handleDownloadQR} variant="outline" className="w-full bg-transparent">
                <Download className="w-4 h-4 mr-2" />
                Download QR Code
              </Button>
            </div>
          </div>

          {/* Event Info */}
          <div className="bg-muted/50 p-3 rounded-lg">
            <p className="text-sm text-muted-foreground">
              Share this link or QR code to let others discover and register for "{eventTitle}"
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}