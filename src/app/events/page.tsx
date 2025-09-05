"use client"

import { useState, useEffect } from "react"
import { Search, ChevronDown, Filter, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Checkbox } from "@/components/ui/checkbox"
import { Navbar } from "@/components/NavBar"
import EventCard, { EventCardSkeleton } from "@/components/EventCard"
import { Skeleton } from "@/components/ui/skeleton" // Import skeleton component

export default function EventsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [sortBy, setSortBy] = useState("Date (Newest)")
  const [showMobileFilters, setShowMobileFilters] = useState(false)
  const [events, setEvents] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [categoriesLoading, setCategoriesLoading] = useState(true) // Separate state for categories loading

  const categories = [
    { id: "hackathon", label: "Hackathon"},
    { id: "workshop", label: "Workshop"},
    { id: "seminar", label: "Seminar"},
    { id: "competition", label: "Competition"},
    { id: "conference", label: "Conference"},
    { id: "networking", label: "Networking"},
    { id: "bootcamp", label: "Bootcamp"},
  ]

  // Fetch events from the API on mount
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setLoading(true)
        setCategoriesLoading(true) // Start loading for categories too
        const res = await fetch('/api/events')
        if (!res.ok) throw new Error('Failed to load events')
        const data = await res.json()
        // Map participants/capacity to the simple 'X/Y' string used in the UI
        const mapped = data.map((e: any) => ({
          ...e,
          participants: `${e.participants}/${e.capacity}`,
        }))
        setEvents(mapped)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
        // Simulate categories loading (in a real app, this might come from an API)
        setTimeout(() => setCategoriesLoading(false), 1000)
      }
    }

    fetchEvents()
  }, [])

  const handleCategoryChange = (categoryId: string, checked: boolean) => {
    if (checked) {
      setSelectedCategories([...selectedCategories, categoryId])
    } else {
      setSelectedCategories(selectedCategories.filter((id) => id !== categoryId))
    }
  }

  const filteredEvents = events.filter((event) => {
    const matchesSearch =
      event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.organizer.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(event.type)
    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-4 text-balance">Discover Amazing Events</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Find hackathons, workshops, seminars and more happening in your area
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar - Hidden on mobile unless filter button is clicked */}
          {showMobileFilters && (
            <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm lg:hidden" onClick={() => setShowMobileFilters(false)}>
              <div 
                className="absolute right-0 top-0 h-full w-3/4 max-w-sm bg-sidebar border-l border-sidebar-border overflow-y-auto p-6"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-semibold text-sidebar-foreground">Filters</h2>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={() => setShowMobileFilters(false)}
                    className="text-sidebar-foreground"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>

                {/* Search */}
                <div className="mb-6">
                  <label className="text-sm font-medium text-sidebar-foreground mb-2 block">Search Events</label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                    <Input
                      placeholder="Search events, organizers..."
                      className="pl-10 bg-input border-border"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                </div>

                {/* Categories */}
                <div className="mb-6">
                  <h3 className="text-sm font-medium text-sidebar-foreground mb-3">Categories</h3>
                  <div className="space-y-3">
                    {categoriesLoading ? (
                      // Show skeleton for categories while loading
                      Array.from({ length: 7 }).map((_, index) => (
                        <div key={index} className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <Skeleton className="h-4 w-4 rounded" />
                            <Skeleton className="h-4 w-24 rounded" />
                          </div>
                        </div>
                      ))
                    ) : (
                      categories.map((category) => (
                        <div key={category.id} className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <Checkbox
                              id={`mobile-${category.id}`}
                              checked={selectedCategories.includes(category.id)}
                              onCheckedChange={(checked) => handleCategoryChange(category.id, checked as boolean)}
                              className="border-sidebar-border data-[state=checked]:bg-sidebar-accent data-[state=checked]:border-sidebar-accent"
                            />
                            <label
                              htmlFor={`mobile-${category.id}`}
                              className="text-sm text-sidebar-foreground cursor-pointer capitalize"
                            >
                              {category.label}
                            </label>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                {/* Sort */}
                <div>
                  <label className="text-sm font-medium text-sidebar-foreground mb-2 block">Sort By</label>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline" className="w-full justify-between border-sidebar-border bg-sidebar">
                        {sortBy}
                        <ChevronDown className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-full">
                      <DropdownMenuItem onClick={() => setSortBy("Date (Newest)")}>Date (Newest)</DropdownMenuItem>
                      <DropdownMenuItem onClick={() => setSortBy("Date (Oldest)")}>Date (Oldest)</DropdownMenuItem>
                      <DropdownMenuItem onClick={() => setSortBy("Most Popular")}>Most Popular</DropdownMenuItem>
                      <DropdownMenuItem onClick={() => setSortBy("Price (Low to High)")}>
                        Price (Low to High)
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>

                {/* Clear Filters */}
                {selectedCategories.length > 0 && (
                  <Button
                    variant="ghost"
                    onClick={() => setSelectedCategories([])}
                    className="w-full mt-4 text-sidebar-accent hover:text-sidebar-accent-foreground hover:bg-sidebar-accent"
                  >
                    Clear All Filters
                  </Button>
                )}

                {/* Apply Filters Button (Mobile Only) */}
                <Button 
                  className="w-full mt-6 lg:hidden" 
                  onClick={() => setShowMobileFilters(false)}
                >
                  Apply Filters
                </Button>
              </div>
            </div>
          )}

          {/* Desktop Sidebar - Always visible on desktop */}
          <aside className="hidden lg:block lg:w-80 flex-shrink-0">
            <div className="bg-sidebar border border-sidebar-border rounded-lg p-6 sticky top-24">
              <h2 className="text-lg font-semibold text-sidebar-foreground mb-4">Filters</h2>

              {/* Search */}
              <div className="mb-6">
                <label className="text-sm font-medium text-sidebar-foreground mb-2 block">Search Events</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    placeholder="Search events, organizers..."
                    className="pl-10 bg-input border-border"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>

              {/* Categories */}
              <div className="mb-6">
                <h3 className="text-sm font-medium text-sidebar-foreground mb-3">Categories</h3>
                <div className="space-y-3">
                  {categoriesLoading ? (
                    // Show skeleton for categories while loading
                    Array.from({ length: 7 }).map((_, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <Skeleton className="h-4 w-4 rounded" />
                          <Skeleton className="h-4 w-24 rounded" />
                        </div>
                      </div>
                    ))
                  ) : (
                    categories.map((category) => (
                      <div key={category.id} className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <Checkbox
                            id={category.id}
                            checked={selectedCategories.includes(category.id)}
                            onCheckedChange={(checked) => handleCategoryChange(category.id, checked as boolean)}
                            className="border-sidebar-border data-[state=checked]:bg-sidebar-accent data-[state=checked]:border-sidebar-accent"
                          />
                          <label
                            htmlFor={category.id}
                            className="text-sm text-sidebar-foreground cursor-pointer capitalize"
                          >
                            {category.label}
                          </label>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Sort */}
              <div>
                <label className="text-sm font-medium text-sidebar-foreground mb-2 block">Sort By</label>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" className="w-full justify-between border-sidebar-border bg-sidebar">
                      {sortBy}
                      <ChevronDown className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-full">
                    <DropdownMenuItem onClick={() => setSortBy("Date (Newest)")}>Date (Newest)</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setSortBy("Date (Oldest)")}>Date (Oldest)</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setSortBy("Most Popular")}>Most Popular</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setSortBy("Price (Low to High)")}>
                      Price (Low to High)
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              {/* Clear Filters */}
              {selectedCategories.length > 0 && (
                <Button
                  variant="ghost"
                  onClick={() => setSelectedCategories([])}
                  className="w-full mt-4 text-sidebar-accent hover:text-sidebar-accent-foreground hover:bg-sidebar-accent"
                >
                  Clear All Filters
                </Button>
              )}
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            {/* Results Info */}
            <div className="flex items-center justify-between mb-6">
              <div>
                {!loading && (
                  <>
                    <p className="text-foreground font-medium">
                      {filteredEvents.length} {filteredEvents.length === 1 ? "event" : "events"} found
                    </p>
                    {selectedCategories.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-2">
                        {selectedCategories.map((categoryId) => {
                          const category = categories.find((c) => c.id === categoryId)
                          return (
                            <Badge key={categoryId} variant="secondary" className="bg-primary/10 text-primary">
                              {category?.label}
                            </Badge>
                          )
                        })}
                      </div>
                    )}
                  </>
                )}
              </div>

              {/* Mobile Filter Toggle */}
              <Button 
                variant="outline" 
                className="lg:hidden bg-transparent"
                onClick={() => setShowMobileFilters(true)}
              >
                <Filter className="w-4 h-4 mr-2" />
                Filters
              </Button>
            </div>

            {/* Event Cards Grid - Using your EventCard component */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {loading ? (
                // Show skeleton cards while loading
                Array.from({ length: 6 }).map((_, index) => (
                  <EventCardSkeleton key={index} />
                ))
              ) : (
                // Show actual event cards when data is loaded
                filteredEvents.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))
              )}
            </div>

            {!loading && filteredEvents.length === 0 && (
              <div className="text-center py-16">
                <div className="max-w-md mx-auto">
                  <h3 className="text-lg font-medium text-foreground mb-2">No events found</h3>
                  <p className="text-muted-foreground mb-4">
                    Try adjusting your search criteria or clearing some filters.
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSearchQuery("")
                      setSelectedCategories([])
                    }}
                  >
                    Clear All Filters
                  </Button>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  )
}