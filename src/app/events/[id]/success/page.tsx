"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, CalendarDays, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

type Event = {
  id: number;
  title: string;
  organizer: string;
  startDate: string;
  startTime: string;
  location: string;
  participants: number;
  type: string;
  price: string;
  image: string;
};

export default function SuccessPage() {
  const params = useParams();
  const eventId = params?.id;
  const [event, setEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (eventId) {
      fetch(`/api/events/${eventId}`)
        .then((res) => res.json())
        .then((data) => setEvent(data))
        .catch(() => setEvent(null))
        .finally(() => setLoading(false));
    }
  }, [eventId]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">Loading event details...</p>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-red-500 font-medium">Event not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-lg p-8 text-center">
        <CheckCircle2 className="mx-auto text-green-500 w-16 h-16 mb-4" />
        <h1 className="text-2xl font-bold text-gray-800 mb-2">
          Registration Successful
        </h1>
        <p className="text-gray-600 mb-4">
          You have successfully registered for:
        </p>
        <h2 className="text-lg font-semibold text-indigo-600 mb-1">
          {event.title}
        </h2>

        <div className="flex flex-col gap-2 text-sm text-gray-600 mb-6">
          <div className="flex items-center justify-center gap-2">
            <CalendarDays className="w-4 h-4 text-gray-500" />
            <span>{event.startDate}</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <Clock className="w-4 h-4 text-gray-500" />
            <span>{event.startTime}</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <MapPin className="w-4 h-4 text-gray-500" />
            <span>{event.location}</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/events">
            <Button variant="outline" className="w-full sm:w-auto">
              Back to Events
            </Button>
          </Link>
          <Link href="/">
            <Button className="w-full sm:w-auto">
              Go to Dashboard
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
