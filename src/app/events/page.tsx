import EventCard, { EventDetails } from "@/components/EventCard";
import { Navbar } from "@/components/NavBar";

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
    return (
        <>
            <Navbar />
            <main className="min-h-screen bg-background p-6">
                <h1 className="text-3xl font-bold mb-6">Upcoming Events</h1>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {demo.map((e) => (
                        <EventCard key={e.id} event={e} />
                    ))}
                </div>
            </main>
        </>
    );
}