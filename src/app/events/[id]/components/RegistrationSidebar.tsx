import { Users, Calendar, MapPin, Share2, Heart, Clock, Tag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { ShareModal } from "@/components/ShareFunction"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Event } from "../page"

interface RegistrationSidebarProps {
  eventData: Event
  onRegisterClick: () => void
}

export default function RegistrationSidebar({ eventData, onRegisterClick }: RegistrationSidebarProps) {
  const spotsRemaining = eventData.capacity - eventData.participants
  const registrationProgress = (eventData.participants / eventData.capacity) * 100
  const isEventFull = spotsRemaining <= 0
  const [isShareOpen, setIsShareOpen] = useState(false)
  const [isSaved, setIsSaved] = useState(false)

  // Format date range with fallback for missing data
  const formatDateRange = (startDate?: string, endDate?: string) => {
    if (!startDate) return "Date to be announced";
    
    try {
      const start = new Date(startDate)
      const startDay = start.getDate()
      const startMonth = start.toLocaleString('default', { month: 'short' })
      const startYear = start.getFullYear()
      
      // If no end date, it's a single day event
      if (!endDate) {
        return `${startDay} ${startMonth}, ${startYear}`
      }
      
      const end = new Date(endDate)
      const endDay = end.getDate()
      const endMonth = end.toLocaleString('default', { month: 'short' })
      const endYear = end.getFullYear()
      
      // If same year
      if (startYear === endYear) {
        // If same month
        if (startMonth === endMonth) {
          // If same day (single day event)
          if (startDay === endDay) {
            return `${startDay} ${startMonth}, ${startYear}`
          }
          return `${startDay} - ${endDay} ${endMonth}, ${endYear}`
        }
        return `${startDay} ${startMonth} - ${endDay} ${endMonth}, ${endYear}`
      }
      return `${startDay} ${startMonth}, ${startYear} - ${endDay} ${endMonth}, ${endYear}`
    } catch (error) {
      console.error("Error formatting date:", error)
      return "Invalid date format"
    }
  }

  // Format time range with fallback for missing data
  const formatTimeRange = (startTime?: string, endTime?: string) => {
    if (!startTime) return "Time to be announced";
    
    const formatTime = (timeString: string) => {
      try {
        const [hours, minutes] = timeString.split(':').map(Number)
        const period = hours >= 12 ? 'PM' : 'AM'
        const formattedHours = hours % 12 || 12
        return `${formattedHours}:${minutes.toString().padStart(2, '0')} ${period}`
      } catch (error) {
        console.error("Error formatting time:", error)
        return timeString // Return original if formatting fails
      }
    }
    
    // If no end time, just show start time
    if (!endTime) {
      return formatTime(startTime)
    }
    
    return `${formatTime(startTime)} - ${formatTime(endTime)}`
  }

  // Determine urgency level based on spots remaining
  const getUrgencyLevel = () => {
    if (isEventFull) return "full"
    if (spotsRemaining <= 5) return "high"
    if (spotsRemaining <= 15) return "medium"
    return "low"
  }
  
  const urgencyLevel = getUrgencyLevel()
  
  const urgencyMessages = {
    full: "This event is fully booked",
    high: "Almost gone! Only a few spots left",
    medium: "Filling up fast! Join now",
    low: "Spots available"
  }

  return (
    <div className="space-y-6">
      {/* Enhanced Event Stats Card */}
      <Card className="bg-white border-slate-200 shadow-lg rounded-xl overflow-hidden relative">
        {/* Decorative element */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-indigo-500"></div>
        
        <CardContent className="p-6">
          {/* Price with attractive styling */}
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center px-5 py-3 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl shadow-sm border border-blue-100">
              <Tag className="w-4 h-4 text-blue-600 mr-2" />
              <span className="text-xl font-bold text-blue-700">{eventData.isPaid ? `NPR ${eventData.price}` : "Free"}</span>
            </div>
          </div>

          {/* Progress Section with enhanced visual design */}
          <div className="mb-6 bg-slate-50 p-4 rounded-xl border border-slate-100">
            <div className="flex justify-between items-center text-sm text-slate-700 mb-3 font-medium">
              <span className="flex items-center">
                <Users className="w-4 h-4 mr-1 text-blue-600" />
                {eventData.participants} registered
              </span>
              <span className={`font-semibold ${
                urgencyLevel === "high" ? "text-red-500" : 
                urgencyLevel === "medium" ? "text-amber-500" : 
                "text-green-500"
              }`}>
                {spotsRemaining} spots left
              </span>
            </div>
            
            {/* Enhanced progress bar with gradient */}
            <div className="relative w-full bg-slate-200 rounded-full h-3 mb-2 overflow-hidden">
              <div
                className="absolute top-0 left-0 h-full rounded-full transition-all duration-700 ease-out"
                style={{ 
                  width: `${registrationProgress}%`,
                  background: "linear-gradient(90deg, #3b82f6 0%, #6366f1 100%)"
                }}
              />
            </div>
            
            <div className="flex justify-between items-center text-xs text-slate-500">
              <span>0</span>
              <span>Capacity: {eventData.capacity}</span>
              <span>{eventData.capacity}</span>
            </div>
            
            {/* Urgency indicator */}
            <div className={`mt-3 text-sm font-medium text-center py-2 px-3 rounded-lg ${
              urgencyLevel === "full" ? "bg-red-100 text-red-700" :
              urgencyLevel === "high" ? "bg-red-100 text-red-700" :
              urgencyLevel === "medium" ? "bg-amber-100 text-amber-700" :
              "bg-green-100 text-green-700"
            }`}>
              {urgencyMessages[urgencyLevel]}
            </div>
          </div>

          {/* Enhanced Register Button with visual feedback */}
          <Button
            onClick={onRegisterClick}
            className={`w-full py-4 text-base font-semibold transition-all duration-300 rounded-xl shadow-md ${
              isEventFull 
                ? "bg-slate-400 hover:bg-slate-400 cursor-not-allowed" 
                : "bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
            }`}
            disabled={isEventFull}
          >
            {isEventFull ? (
              <span className="flex items-center justify-center">
                <Clock className="w-5 h-5 mr-2" />
                Fully Booked
              </span>
            ) : (
              "Register Now"
            )}
          </Button>

          {/* Enhanced Terms Notice */}
          <p className="text-xs text-slate-500 text-center mt-4 px-2">
            By registering, you agree to our <a href="#" className="text-blue-600 hover:underline">Terms</a> and <a href="#" className="text-blue-600 hover:underline">Privacy Policy</a>
          </p>
        </CardContent>
      </Card>

      {/* Event Details - Enhanced Design */}
      <Card className="bg-white border-slate-200 shadow-lg rounded-xl overflow-hidden">
        <CardHeader className="pb-4 pt-6 px-6">
          <CardTitle className="text-xl font-bold text-slate-800 flex items-center">
            <div className="w-2 h-5 bg-blue-600 rounded-full mr-3"></div>
            Event Details
          </CardTitle>
        </CardHeader>
        <CardContent className="px-6 pb-6">
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-3 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors">
              <div className="p-2 bg-blue-100 rounded-lg flex-shrink-0">
                <Calendar className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <div className="text-sm font-semibold text-slate-800">
                  {formatDateRange(eventData.startDate, eventData.endDate)}
                </div>
                <div className="text-sm text-slate-500 flex items-center mt-1">
                  <Clock className="w-4 h-4 mr-1" />
                  {formatTimeRange(eventData.startTime, eventData.endTime)}
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-4 p-3 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors">
              <div className="p-2 bg-blue-100 rounded-lg flex-shrink-0">
                <MapPin className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <div className="text-sm font-semibold text-slate-800">Location</div>
                <div className="text-sm text-slate-500">{eventData.location}</div>
              </div>
            </div>
            
            <div className="flex items-center gap-4 p-3 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors">
              <div className="p-2 bg-blue-100 rounded-lg flex-shrink-0">
                <Users className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <div className="text-sm font-semibold text-slate-800">Organizer</div>
                <div className="text-sm text-slate-500">{eventData.organizer}</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Share Event - Enhanced Design */}
      <Card className="bg-white border-slate-200 shadow-lg rounded-xl overflow-hidden">
        <CardHeader className="pb-4 pt-6 px-6">
          <CardTitle className="text-xl font-bold text-slate-800 flex items-center">
            <div className="w-2 h-5 bg-blue-600 rounded-full mr-3"></div>
            Share This Event
          </CardTitle>
        </CardHeader>
        <CardContent className="px-6 pb-6">
          <div className="flex gap-3">
            <Button 
              onClick={() => setIsShareOpen(true)} 
              variant="outline" 
              size="lg" 
              className="flex-1 border-slate-300 text-slate-700 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 transition-colors rounded-xl py-3"
            >
              <Share2 className="w-5 h-5 mr-2" />
              Share
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className={`flex-1 border-slate-300 transition-colors rounded-xl py-3 ${
                isSaved 
                  ? "bg-red-50 border-red-200 text-red-600 hover:bg-red-100" 
                  : "text-slate-700 hover:bg-red-50 hover:text-red-600 hover:border-red-200"
              }`}
              onClick={() => setIsSaved(!isSaved)}
            >
              <Heart className={`w-5 h-5 mr-2 ${isSaved ? "fill-current" : ""}`} />
              {isSaved ? "Saved" : "Save"}
            </Button>
          </div>
        </CardContent>
      </Card>
      
      {/* Render share modal for the sidebar */}
      <SidebarShareModalWrapper eventData={eventData} isOpen={isShareOpen} onClose={() => setIsShareOpen(false)} />
    </div>
  )
}

// Share modal for the sidebar
function SidebarShareModalWrapper({ eventData, isOpen, onClose }: { eventData: RegistrationSidebarProps["eventData"]; isOpen: boolean; onClose: () => void }) {
  return (
    <ShareModal isOpen={isOpen} onClose={onClose} eventTitle={eventData.title} eventId={eventData.id} />
  )
}