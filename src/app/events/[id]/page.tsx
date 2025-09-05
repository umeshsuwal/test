import { notFound } from "next/navigation";
import { Navbar } from "@/components/NavBar";
import EventImage from "@/components/events/EventImage";
import EventHeader from "@/components/events/EventHeader";
import EventInfoItem from "@/components/events/EventInfoItem";
import EventActions from "@/components/events/EventActions";

// This would typically come from a database or API
const demoEvents = [
  {
    id: 1,
    title: "Hackathon Kathmandu",
    date: "2025-09-20",
    time: "09:00",
    location: "Pulchowk, Kathmandu",
    image: "/images/img1.png",
    description: "Join us for an exciting 24-hour hackathon where developers, designers, and innovators come together to build amazing projects. This event features workshops, mentorship, and great prizes! Don't miss this opportunity to network with industry professionals and showcase your skills.",
    category: "Technology",
    attendees: 120,
    maxAttendees: 150,
    organizer: "Tech Community Nepal",
    organizerAvatar: "/images/avatar1.png",
  },
  {
    id: 2,
    title: "AI Workshop",
    date: "2025-10-05",
    time: "10:30",
    location: "Virtual",
    image: "/images/img2.png",
    description: "Learn the fundamentals of Artificial Intelligence and Machine Learning in this hands-on workshop. No prior experience required. Perfect for beginners looking to get started with AI. Our expert instructors will guide you through practical exercises and real-world applications.",
    category: "Education",
    attendees: 85,
    maxAttendees: 100,
    organizer: "AI Experts Group",
    organizerAvatar: "/images/avatar2.png",
  },
];

interface EventPageProps {
  params: {
    id: string;
  };
}

export default function EventPage({ params }: EventPageProps) {
  const event = demoEvents.find(e => e.id === parseInt(params.id));
  
  if (!event) {
    notFound();
  }

  // Format date to be more readable
  const formattedDate = new Date(event.date).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  // Icons for event info items
  const dateIcon = (
    <svg className="w-6 h-6 text-blue-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  );

  const timeIcon = (
    <svg className="w-6 h-6 text-blue-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );

  const locationIcon = (
    <svg className="w-6 h-6 text-blue-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );

  const attendeesIcon = (
    <svg className="w-6 h-6 text-blue-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
  );

  const organizerIcon = (
    <svg className="w-6 h-6 text-blue-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
  );

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 p-4 md:p-6">
        <div className="max-w-5xl mx-auto">
          {/* Main Event Card */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden transition-all duration-300 hover:shadow-2xl">
            <EventImage image={event.image} title={event.title} />
            
            <div className="p-6 md:p-8">
              <EventHeader 
                title={event.title}
                category={event.category}
                attendees={event.attendees}
                maxAttendees={event.maxAttendees}
              />
              
              <p className="text-gray-700 text-lg mb-8 leading-relaxed border-l-4 border-blue-500 pl-4 italic">
                {event.description}
              </p>
              
              {/* Event Details Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <EventInfoItem 
                  icon={dateIcon}
                  label="Date"
                  value={formattedDate}
                />
                
                <EventInfoItem 
                  icon={timeIcon}
                  label="Time"
                  value={event.time}
                />
                
                <EventInfoItem 
                  icon={locationIcon}
                  label="Location"
                  value={event.location}
                />
                
                <EventInfoItem 
                  icon={attendeesIcon}
                  label="Attendees"
                  value={`${event.attendees} registered (${event.maxAttendees - event.attendees} spots left)`}
                />
              </div>
              
              {/* Organizer Info */}
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-5 rounded-xl mb-8 border border-blue-100">
                <div className="flex items-center">
                  {organizerIcon}
                  <div>
                    <p className="font-semibold text-gray-900 text-lg">Organized by</p>
                    <p className="text-gray-700 font-medium">{event.organizer}</p>
                  </div>
                </div>
              </div>
              
              {/* Action Buttons */}
              <EventActions />
            </div>
          </div>
          
          {/* Additional Information Section */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* What to Expect Section */}
            <div className="bg-white rounded-2xl shadow-md p-6 md:p-8">
              <h3 className="text-xl font-bold mb-6 text-gray-900 flex items-center pb-3 border-b border-gray-100">
                <svg className="w-6 h-6 text-blue-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                What to Expect
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-green-500 mt-1 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-700">Networking opportunities with industry professionals</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-green-500 mt-1 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-700">Hands-on learning experiences</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-green-500 mt-1 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-700">Refreshments and snacks provided</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-green-500 mt-1 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-700">Certificate of participation</span>
                </li>
              </ul>
            </div>
            </div>
        </div>
      </main>
    </>
  );
}

// Generate metadata for the page
export async function generateMetadata({ params }: EventPageProps) {
  const event = demoEvents.find(e => e.id === parseInt(params.id));
  
  if (!event) {
    return {
      title: "Event Not Found",
    };
  }

  return {
    title: `${event.title} | EventHub`,
    description: event.description,
  };
}

// Generate static params for pre-rendering
export async function generateStaticParams() {
  return demoEvents.map(event => ({
    id: event.id.toString(),
  }));
}