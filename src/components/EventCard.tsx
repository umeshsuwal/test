import { Calendar, MapPin, Users, Clock, Tag } from "lucide-react"
import { Card, CardContent, CardHeader, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import Link from "next/link"
import { cn } from "@/lib/utils"

interface EventCardProps {
  event?: {
    id: number
    title: string
    organizer: string
    startDate?: string // ISO format: "2024-03-15"
    startTime?: string // Format: "09:00"
    location: string
    participants: string
    type: string
    price: string
    image: string
  }
  isLoading?: boolean
  className?: string
}

// Remove duplicate function declaration
export default function EventCard({ event, className, isLoading }: EventCardProps) {
  if (isLoading) {
    // Skeleton loader UI
    return (
      <Card className={cn(
        "overflow-hidden rounded-xl shadow-md bg-card border border-border p-0",
        className
      )}>
        <div className="relative">
          <Skeleton className="w-full h-48 rounded-t-xl" />
          {/* Skeleton for badges */}
          <div className="absolute top-3 left-3 z-10">
            <Skeleton className="h-6 w-16 rounded-full" />
          </div>
          <div className="absolute top-3 right-3 z-10">
            <Skeleton className="h-6 w-12 rounded-full" />
          </div>
        </div>
        <CardHeader className="pb-2 pt-3 px-5">
          <Skeleton className="h-6 w-4/5 mb-2" />
          <div className="flex items-center gap-2">
            <Skeleton className="h-3 w-3 rounded-full" />
            <Skeleton className="h-4 w-3/5" />
          </div>
        </CardHeader>
        <CardContent className="pt-0 px-5 pb-2">
          <div className="space-y-3 mb-2">
            <div className="flex items-center gap-2">
              <Skeleton className="h-4 w-4 rounded" />
              <Skeleton className="h-4 w-2/3" />
            </div>
            <div className="flex items-center gap-2">
              <Skeleton className="h-4 w-4 rounded" />
              <Skeleton className="h-4 w-1/2" />
            </div>
            <div className="flex items-center gap-2">
              <Skeleton className="h-4 w-4 rounded" />
              <Skeleton className="h-4 w-4/5" />
            </div>
            <div className="flex items-center gap-2">
              <Skeleton className="h-4 w-4 rounded" />
              <Skeleton className="h-4 w-1/3" />
            </div>
          </div>
        </CardContent>
        <CardFooter className="pt-0 px-5 pb-4">
          <Skeleton className="h-10 w-full rounded-md" />
        </CardFooter>
      </Card>
    )
  }
  // Format date to be more readable
  const formatDate = (dateString?: string) => {
    if (!dateString) return ''
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    })
  }

  // Format time to 12-hour format
  const formatTime = (timeString?: string) => {
    if (!timeString) return ''
    const [hours, minutes] = timeString.split(':')
    const hour = parseInt(hours)
    return `${hour % 12 || 12}:${minutes} ${hour >= 12 ? 'PM' : 'AM'}`
  }

  return (
    <Card className={cn(
      "overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-all duration-300 bg-card border border-border group hover:-translate-y-1 p-0",
      className
    )}>
      <div className="relative">
        <div className="overflow-hidden rounded-t-xl">
          <img
            src={event?.image || "/placeholder.svg"}
            alt={event?.title || "Event image"}
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300 opacity-80"
          />
          {/* Subtle overlay for readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent" />
        </div>
        {/* Event badges */}
        <div className="absolute top-3 left-3 z-10">
          <Badge variant="secondary" className="bg-primary/90 text-primary-foreground backdrop-blur-sm shadow-md">
            {event?.type}
          </Badge>
        </div>
        <div className="absolute top-3 right-3 z-10">
          <Badge
            variant="outline"
            className={`${event?.price === "Free" ?
              "bg-accent text-accent-foreground" : "bg-card text-card-foreground"
              } border-border shadow-md`}
          >
            {event?.price}
          </Badge>
        </div>
      </div>

      <CardHeader className="pb-2 pt-3 px-5">
  <Link href={event ? `/events/${event.id}` : "#"} className="group-hover:text-primary transition-colors">
          <h3 className="font-semibold text-lg text-foreground line-clamp-2 leading-tight mb-2">
            {event?.title}
          </h3>
        </Link>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Users className="w-3 h-3 flex-shrink-0" />
          <span className="truncate">{event?.organizer}</span>
        </div>
      </CardHeader>

      <CardContent className="pt-0 px-5 pb-2">
        <div className="space-y-2 mb-2">
          <div className="flex items-start gap-2 text-sm">
            <Calendar className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
            <span>{formatDate(event?.startDate)}</span>
          </div>
          <div className="flex items-start gap-2 text-sm">
            <Clock className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
            <span>{formatTime(event?.startTime)}</span>
          </div>
          <div className="flex items-start gap-2 text-sm">
            <MapPin className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
            <span className="line-clamp-2">{event?.location}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Users className="w-4 h-4 text-muted-foreground flex-shrink-0" />
            <div className="w-full flex items-center justify-between">
              <span>{event?.participants} participants</span>
            </div>
          </div>
        </div>
      </CardContent>

      <CardFooter className="pt-0 px-5 pb-4">
        <Button asChild className="w-full bg-primary hover:bg-primary/90">
          <Link href={event ? `/events/${event.id}` : "#"}>View Details</Link>
        </Button>
      </CardFooter>
    </Card>
  )
}

// Skeleton component for loading state
export function EventCardSkeleton({ className }: { className?: string }) {
  return (
    <Card className={cn(
      "overflow-hidden rounded-xl shadow-md bg-card border border-border p-0",
      className
    )}>
      <div className="relative">
        <Skeleton className="w-full h-48 rounded-t-xl" />
        {/* Skeleton for badges */}
        <div className="absolute top-3 left-3 z-10">
          <Skeleton className="h-6 w-16 rounded-full" />
        </div>
        <div className="absolute top-3 right-3 z-10">
          <Skeleton className="h-6 w-12 rounded-full" />
        </div>
      </div>

      <CardHeader className="pb-2 pt-3 px-5">
        <Skeleton className="h-6 w-4/5 mb-2" />
        <div className="flex items-center gap-2">
          <Skeleton className="h-3 w-3 rounded-full" />
          <Skeleton className="h-4 w-3/5" />
        </div>
      </CardHeader>

      <CardContent className="pt-0 px-5 pb-2">
        <div className="space-y-3 mb-2">
          <div className="flex items-center gap-2">
            <Skeleton className="h-4 w-4 rounded" />
            <Skeleton className="h-4 w-2/3" />
          </div>
          <div className="flex items-center gap-2">
            <Skeleton className="h-4 w-4 rounded" />
            <Skeleton className="h-4 w-1/2" />
          </div>
          <div className="flex items-center gap-2">
            <Skeleton className="h-4 w-4 rounded" />
            <Skeleton className="h-4 w-4/5" />
          </div>
          <div className="flex items-center gap-2">
            <Skeleton className="h-4 w-4 rounded" />
            <Skeleton className="h-4 w-1/3" />
          </div>
        </div>
      </CardContent>

      <CardFooter className="pt-0 px-5 pb-4">
        <Skeleton className="h-10 w-full rounded-md" />
      </CardFooter>
    </Card>
  )
}