import { ArrowLeft, Users, Calendar, Clock, MapPin, Zap } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import { Event } from "../page"

interface EventHeaderProps {
  eventData: Event
}

export default function EventHeader({ eventData }: EventHeaderProps) {
  const router = useRouter()
  
  const formatDate = (dateString?: string) => {
    if (!dateString) return "Date to be announced";
    
    try {
      const date = new Date(dateString)
      const day = date.getDate()
      const month = date.toLocaleString('default', { month: 'short' })
      const year = date.getFullYear()
      return `${day} ${month}, ${year}`
    } catch (error) {
      console.error("Error formatting date:", error)
      return dateString
    }
  }

  const formatTime = (timeString?: string) => {
    if (!timeString) return "Time to be announced";
    
    try {
      const [hours, minutes] = timeString.split(':').map(Number)
      const period = hours >= 12 ? 'PM' : 'AM'
      const formattedHours = hours % 12 || 12
      return `${formattedHours}:${minutes.toString().padStart(2, '0')} ${period}`
    } catch (error) {
      console.error("Error formatting time:", error)
      return timeString
    }
  }

  return (
    <div>
      <div className="relative mb-6 rounded-2xl overflow-hidden shadow-lg">
        <img
          src={eventData.image || "/placeholder.svg"}
          alt={eventData.title}
          className="w-full h-72 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        
        {/* Back Button positioned in top-left corner */}
        <div className="absolute top-4 left-4">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => router.back()} 
            className="bg-transparent hover:bg-violet-300 text-white border border-slate-200 backdrop-blur-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </Button>
        </div>
        
        <div className="absolute bottom-4 left-6 text-white">
          <div className="flex gap-2 mb-2">
            <Badge variant="secondary" className="bg-blue-600 text-white border-0">
              {eventData.type}
            </Badge>
            <Badge variant="outline" className="bg-emerald-500 text-white border-0">
              {eventData.isPaid ? `NPR ${eventData.price}` : "Free"}
            </Badge>
          </div>
          <h1 className="text-3xl font-bold mb-2">{eventData.title}</h1>
          <div className="flex items-center gap-4 text-blue-100">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              <span>{eventData.organizer}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>{formatDate(eventData.startDate)}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>{formatTime(eventData.startTime)}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 text-slate-600 mb-6 p-4 bg-white rounded-xl shadow-sm">
        <MapPin className="w-5 h-5 text-blue-600" />
        <span>{eventData.location}</span>
      </div>

      <Card className="bg-white border-slate-200 shadow-sm rounded-xl">
        <CardHeader className="pb-3">
          <CardTitle className="text-xl text-slate-800 flex items-center gap-2">
            <Zap className="w-5 h-5 text-blue-600" />
            Event Description
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-slate-700 leading-relaxed">{eventData.description}</p>
        </CardContent>
      </Card>
    </div>
  )
}