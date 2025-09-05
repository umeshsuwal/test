// src/app/events/page.tsx
"use client"; // <-- MUST be the first line

import EventCard, { EventDetails, EventCardSkeleton } from "@/components/EventCard";
import { Navbar } from "@/components/NavBar";
import { useEffect, useState } from "react";

// Demo data (replace later with real API fetch)
const demo: EventDetails[] = [
  {
    id: 1,
    title: "Hackathon Kathmandu",
    date: "2025-09-20",
    time: "09:00",
    location: "Pulchowk, Kathmandu",
    image: "/images/img1.png",
  },
  {
    id: 2,
    title: "AI Workshop",
    date: "2025-10-05",
    time: "10:30",
    location: "Virtual",
    image: "/images/img2.png",
  },
];

export default function EventsPage() {
  const [loading, setLoading] = useState(true);
  const [events, setEvents] = useState<EventDetails[]>([]);

  // Simulate async fetch (replace with real API call)
  useEffect(() => {
    const timer = setTimeout(() => {
      setEvents(demo);
      setLoading(false);
    }, 2000); // 2 seconds loading
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background p-6">
        <h1 className="text-3xl font-bold mb-6">Upcoming Events</h1>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {loading
            ? Array.from({ length: 3 }).map((_, i) => <EventCardSkeleton key={i} />)
            : events.map((e) => <EventCard key={e.id} event={e} />)}
        </div>
      </main>
    </>
  );
}
