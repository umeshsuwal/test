
"use client";

import { Calendar, MapPin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { motion } from 'framer-motion'


import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

export type EventDetails = {
  id: string | number;
  title: string;
  date?: string; // ISO: "2025-09-20"
  time?: string; // 24h: "09:00"
  location?: string;
  image?: string;
  href?: string; // defaults to `/events/${id}`
};

// ------------------
// Real EventCard
// ------------------
export default function EventCard({
  event,
  className,
}: {
  event: EventDetails;
  className?: string;
}) {
  const dateStr = event.date
    ? new Date(event.date).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : null;
  const timeStr = formatTime(event.time);

  return (
    <Card
      className={`overflow-hidden rounded-xl bg-card border border-border ${className ?? ""}`}
    >
      {event.image ? (
        <img
          src={event.image}
          alt=""
          className="w-full h-40 object-cover"
          loading="lazy"
        />
      ) : null}

      <CardContent className="p-4">
        <h3 className="text-lg font-semibold leading-tight text-foreground line-clamp-2">
          {event.title}
        </h3>

        {(dateStr || timeStr) && (
          <div className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span>{[dateStr, timeStr].filter(Boolean).join(" • ")}</span>
          </div>
        )}

        {event.location && (
          <div className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4" />
            <span className="line-clamp-1">{event.location}</span>
          </div>
        )}
      
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="mt-4 w-full bg-primary text-primary-foreground px-4 py-2 rounded-md font-medium hover:bg-primary/90 transition-colors"
          onClick={() => window.location.href = event.href ?? `/events/${event.id}`}
        >
          View details
        </motion.button>
        
      </CardContent>
    </Card>
  );
}

// ------------------
// Skeleton Version
// ------------------
export function EventCardSkeleton({ className }: { className?: string }) {
  return (
    <SkeletonTheme baseColor="#e5e7eb" highlightColor="#f3f4f6">
      <Card
        className={`overflow-hidden rounded-xl bg-card border border-border ${className ?? ""}`}
      >
        <Skeleton height={160} width="100%" /> {/* Image placeholder */}

        <CardContent className="p-4 space-y-3">
          <Skeleton height={20} width="70%" /> {/* Title */}
          <Skeleton height={16} width="50%" /> {/* Date & time */}
          <Skeleton height={16} width="60%" /> {/* Location */}
          <Skeleton height={40} width="100%" borderRadius={6} /> {/* Button */}
        </CardContent>
      </Card>
    </SkeletonTheme>
  );
}

// ------------------
// Helper
// ------------------
function formatTime(time?: string) {
  if (!time) return "";
  const [hhRaw, mmRaw] = time.split(":");
  const hh = Number(hhRaw);
  const mm = Number(mmRaw ?? 0);
  const h12 = hh % 12 || 12;
  const ampm = hh >= 12 ? "PM" : "AM";
  return `${h12}:${String(mm).padStart(2, "0")} ${ampm}`;
}
