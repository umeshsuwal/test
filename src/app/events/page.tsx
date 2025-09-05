"use client"

import { useState, useEffect } from "react"
import { Search, ChevronDown, Filter, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Checkbox } from "@/components/ui/checkbox"
import { Navbar } from "@/components/NavBar"

// IT-focused mock event data
const mockEvents = [
  {
    id: 1,
    title: "React Summit 2025",
    organizer: "React Developers Community",
    startDate: "2025-09-15",
    startTime: "09:00",
    location: "San Francisco Convention Center",
    participants: "500",
    type: "Conference",
    price: "Paid",
    image: "/images/image1.png"
  },
  {
    id: 2,
    title: "AWS Cloud Day",
    organizer: "Amazon Web Services",
    startDate: "2025-10-22",
    startTime: "10:00",
    location: "Seattle Tech Hub",
    participants: "300",
    type: "Workshop",
    price: "Free",
    image: "/images/image2.png"
  },
  {
    id: 3,
    title: "Python Data Science Workshop",
    organizer: "Data Science Association",
    startDate: "2025-09-25",
    startTime: "13:30",
    location: "New York Innovation Center",
    participants: "80",
    type: "Workshop",
    price: "Paid",
    image: "/images/image3.png"
  },
  {
    id: 4,
    title: "DevOps Conference",
    organizer: "DevOps Institute",
    startDate: "2025-09-12",
    startTime: "08:45",
    location: "Austin Convention Center",
    participants: "450",
    type: "Conference",
    price: "Paid",
    image: "/images/image4.png"
  },
  {
    id: 5,
    title: "UI/UX Design Sprint",
    organizer: "Design Thinking Group",
    startDate: "2025-09-28",
    startTime: "09:30",
    location: "Chicago Design Hub",
    participants: "60",
    type: "Workshop",
    price: "Free",
    image: "/images/image5.png"
  },
  {
    id: 6,
    title: "Blockchain Developers Meetup",
    organizer: "Blockchain Enthusiasts",
    startDate: "2025-11-18",
    startTime: "18:00",
    location: "Boston Tech Center",
    participants: "120",
    type: "Meetup",
    price: "Free",
    image: "/images/image6.png"
  }
]

export default function EventsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [sortBy, setSortBy] = useState("Date (Newest)")
  const [showMobileFilters, setShowMobileFilters] = useState(false)
  const [events, setEvents] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)

  const skeletonCount = Math.min(mockEvents.length, 100);

  // Simulate API call
  useEffect(() => {
    const fetchEvents = async () => {
      setIsLoading(true)
      // Simulate network request
      await new Promise(resolve => setTimeout(resolve, 1500))
      setEvents(mockEvents)
      setIsLoading(false)
    }
    fetchEvents()
  }, [])

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="container mx-auto px-4">
          <div className="mb-8 text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Tech Events</h1>
            <p className="text-lg text-gray-600">Discover upcoming technology conferences, workshops, and meetups</p>
          </div>

          {/* Events Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {isLoading ? (
              // Show skeleton loaders while loading
              Array.from({ length: skeletonCount }).map((_, index) => (
                <EventCard key={index} isLoading={true} />
              ))
            ) : (
              // Show actual events
              events.map(event => (
                <EventCard key={event.id} event={event} />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}