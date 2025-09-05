"use client"

import { useState, useEffect } from "react"
import EventCard from "@/components/EventCard"
import { Navbar } from "@/components/NavBar"

// Mock events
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
  },
  {
    id: 7,
    title: "Global Hackathon 2025",
    organizer: "Tech Innovators",
    startDate: "2025-12-05",
    startTime: "10:00",
    location: "Virtual Event",
    participants: "1000",
    type: "Hackathon",
    price: "Free",
    image: "/images/image7.png"
  },
  {
    id: 8,
    title: "AI Hackathon Challenge",
    organizer: "AI Research Lab",
    startDate: "2025-11-10",
    startTime: "09:00",
    location: "San Francisco Tech Hub",
    participants: "500",
    type: "Hackathon",
    price: "Paid",
    image: "/images/image8.png"
  }
]

// Filter options
const eventTypes = ["Conference", "Workshop", "Meetup", "Hackathon", "Seminar"]
const priceOptions = ["Free", "Paid"]
const sortOptions = ["Newest", "Oldest", "Ongoing"]

export default function EventsPage() {
  const [events, setEvents] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // Filters
  const [selectedTypes, setSelectedTypes] = useState<string[]>([])
  const [selectedPrices, setSelectedPrices] = useState<string[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState("Newest")

  const skeletonCount = Math.min(mockEvents.length, 100);

  // Simulate API call
  useEffect(() => {
    const fetchEvents = async () => {
      setIsLoading(true)
      await new Promise(resolve => setTimeout(resolve, 1500))
      setEvents(mockEvents)
      setIsLoading(false)
    }
    fetchEvents()
  }, [])

  // Toggle checkbox filters
  const toggleFilter = (value: string, filter: string[], setFilter: (v: string[]) => void) => {
    if (filter.includes(value)) {
      setFilter(filter.filter(f => f !== value))
    } else {
      setFilter([...filter, value])
    }
  }

  // Apply filtering and sorting
  const filteredEvents = events.filter(event => {
    const typeMatch = selectedTypes.length === 0 || selectedTypes.includes(event.type)
    const priceMatch = selectedPrices.length === 0 || 
                      (selectedTypes.includes("Hackathon") ? selectedPrices.includes(event.price) : true)
    const searchMatch =
      event.title.toLowerCase().includes(searchQuery.toLowerCase())

    return typeMatch && priceMatch && searchMatch
  })

  // Sort events based on selected option
  const sortedEvents = [...filteredEvents].sort((a, b) => {
    const currentDate = new Date();
    
    switch (sortBy) {
      case "Newest":
        return new Date(b.startDate).getTime() - new Date(a.startDate).getTime();
      case "Oldest":
        return new Date(a.startDate).getTime() - new Date(b.startDate).getTime();
      case "Ongoing":
        // For ongoing events, we'll prioritize events happening today
        const aDate = new Date(a.startDate);
        const bDate = new Date(b.startDate);
        
        // Check if events are happening today
        const aIsToday = aDate.toDateString() === currentDate.toDateString();
        const bIsToday = bDate.toDateString() === currentDate.toDateString();
        
        if (aIsToday && !bIsToday) return -1;
        if (!aIsToday && bIsToday) return 1;
        if (aIsToday && bIsToday) {
          // If both are today, sort by time
          return a.startTime.localeCompare(b.startTime);
        }
        
        // For future events, sort by date
        return aDate.getTime() - bDate.getTime();
      default:
        return 0;
    }
  })

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <div className="flex flex-1 bg-gray-50">
        
        {/* Sidebar Filters */}
        <aside className="w-72 bg-white shadow-lg border-r p-6 hidden md:block">
          <h2 className="text-xl font-semibold mb-4">Filters</h2>

          {/* Search Bar */}
          <div className="mb-6">
            <input
              type="text"
              placeholder="Search by title or organizer..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-3 py-2 border rounded-lg focus:ring focus:ring-blue-200"
            />
          </div>

          {/* Event Type Filters */}
          <div className="mb-6">
            <h3 className="font-medium mb-2">Event Type</h3>
            {eventTypes.map(type => (
              <label key={type} className="flex items-center gap-2 mb-2">
                <input
                  type="checkbox"
                  checked={selectedTypes.includes(type)}
                  onChange={() => toggleFilter(type, selectedTypes, setSelectedTypes)}
                  className="h-4 w-4 text-blue-600 border-gray-300 rounded"
                />
                <span className="text-gray-700">{type}</span>
              </label>
            ))}
          </div>

          {/* Price Filters - Only show when Hackathon is selected */}
          {selectedTypes.includes("Hackathon") && (
            <div className="mb-6">
              <h3 className="font-medium mb-2">Price</h3>
              {priceOptions.map(price => (
                <label key={price} className="flex items-center gap-2 mb-2">
                  <input
                    type="checkbox"
                    checked={selectedPrices.includes(price)}
                    onChange={() => toggleFilter(price, selectedPrices, setSelectedPrices)}
                    className="h-4 w-4 text-blue-600 border-gray-300 rounded"
                  />
                  <span className="text-gray-700">{price}</span>
                </label>
              ))}
            </div>
          )}

          {/* Sorting Options */}
          <div>
            <h3 className="font-medium mb-2">Sort By</h3>
            {sortOptions.map(option => (
              <label key={option} className="flex items-center gap-2 mb-2">
                <input
                  type="radio"
                  name="sort"
                  checked={sortBy === option}
                  onChange={() => setSortBy(option)}
                  className="h-4 w-4 text-blue-600 border-gray-300 rounded"
                />
                <span className="text-gray-700">{option}</span>
              </label>
            ))}
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          <div className="mb-8 text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Tech Events</h1>
            <p className="text-lg text-gray-600">Discover upcoming technology conferences, workshops, and meetups</p>
          </div>

          {/* Events Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {isLoading ? (
              Array.from({ length: skeletonCount }).map((_, index) => (
                <EventCard key={index} isLoading={true} />
              ))
            ) : (
              sortedEvents.length > 0 ? (
                sortedEvents.map(event => (
                  <EventCard key={event.id} event={event} />
                ))
              ) : (
                <p className="col-span-full text-center text-gray-500">No events found.</p>
              )
            )}
          </div>
        </main>
      </div>
    </div>
  )
}