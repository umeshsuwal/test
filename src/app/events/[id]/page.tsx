import { notFound } from "next/navigation";
import { Navbar } from "@/components/NavBar";
import EventImage from "@/components/events/EventImage";
import EventHeader from "@/components/events/EventHeader";
import EventInfoItem from "@/components/events/EventInfoItem";
import EventActions from "@/components/events/EventActions";

// Using the same mockEvents from the first code
const mockEvents = [
  {
    id: 1,
    title: "React Summit 2024",
    organizer: "React Developers Community",
    startDate: "2024-04-15",
    startTime: "09:00",
    location: "San Francisco Convention Center",
    participants: "500",
    type: "Conference",
    price: "Paid",
    image: "/images/img1.png",
    description: "A summit for React developers to learn and network.",
  // category removed
    attendees: 400,
    maxAttendees: 520,
  // organizerAvatar removed
  },
  {
    id: 2,
    title: "AWS Cloud Day",
    organizer: "Amazon Web Services",
    startDate: "2024-03-22",
    startTime: "10:00",
    location: "Seattle Tech Hub",
    participants: "300",
    type: "Workshop",
    price: "Free",
    image: "/images/img2.png",
    description: "Explore AWS cloud technologies and best practices.",
  // category removed
    attendees: 250,
    maxAttendees: 320,
  // organizerAvatar removed
  },
  {
    id: 3,
    title: "Python Data Science Workshop",
    organizer: "Data Science Association",
    startDate: "2024-04-05",
    startTime: "13:30",
    location: "New York Innovation Center",
    participants: "80",
    type: "Workshop",
    price: "Paid",
    image: "/images/img1.png",
    description: "Hands-on workshop for Python data science enthusiasts.",
  // category removed
    attendees: 60,
    maxAttendees: 100,
  // organizerAvatar removed
  },
  {
    id: 4,
    title: "DevOps Conference",
    organizer: "DevOps Institute",
    startDate: "2024-05-12",
    startTime: "08:45",
    location: "Austin Convention Center",
    participants: "450",
    type: "Conference",
    price: "Paid",
    image: "/images/img2.png",
    description: "Conference for DevOps professionals and enthusiasts.",
  // category removed
    attendees: 420,
    maxAttendees: 470,
  // organizerAvatar removed
  },
  {
    id: 5,
    title: "UI/UX Design Sprint",
    organizer: "Design Thinking Group",
    startDate: "2024-03-28",
    startTime: "09:30",
    location: "Chicago Design Hub",
    participants: "60",
    type: "Workshop",
    price: "Free",
    image: "/images/img1.png",
    description: "Sprint for UI/UX designers to collaborate and innovate.",
  // category removed
    attendees: 50,
    maxAttendees: 80,
  // organizerAvatar removed
  },
  {
    id: 6,
    title: "Blockchain Developers Meetup",
    organizer: "Blockchain Enthusiasts",
    startDate: "2024-04-18",
    startTime: "18:00",
    location: "Boston Tech Center",
    participants: "120",
    type: "Meetup",
    price: "Free",
    image: "/images/img2.png",
    description: "Meetup for blockchain developers to share ideas.",
  // category removed
    attendees: 100,
    maxAttendees: 140,
  // organizerAvatar removed
  }
];

interface EventPageProps {
  params: {
    id: string;
  };
}

export default function EventPage({ params }: EventPageProps) {
  const event = mockEvents.find(e => e.id === parseInt(params.id));
  
  if (!event) {
    notFound();
  }

  // Format date to be more readable
  const formattedDate = new Date(event.startDate).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  // Default values for missing fields
  const description = event.description || `Join us for ${event.title}, a ${event.type.toLowerCase()} organized by ${event.organizer}. This event will take place at ${event.location}.`;
  // category removed
  const attendees = event.attendees || parseInt(event.participants) || 50;
  const maxAttendees = event.maxAttendees || parseInt(event.participants) + 20 || 100;
  // organizerAvatar removed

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
                category={event.type}
                attendees={attendees}
                maxAttendees={maxAttendees}
              />
              
              <p className="text-gray-700 text-lg mb-8 leading-relaxed border-l-4 border-blue-500 pl-4 italic">
                {description}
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
                  value={event.startTime}
                />
                
                <EventInfoItem 
                  icon={locationIcon}
                  label="Location"
                  value={event.location}
                />
                
                <EventInfoItem 
                  icon={attendeesIcon}
                  label="Attendees"
                  value={`${attendees} registered (${maxAttendees - attendees} spots left)`}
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
            
            {/* Event Type & Price */}
            <div className="bg-white rounded-2xl shadow-md p-6 md:p-8">
              <h3 className="text-xl font-bold mb-6 text-gray-900 flex items-center pb-3 border-b border-gray-100">
                <svg className="w-6 h-6 text-blue-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Event Details
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Event Type:</span>
                  <span className="font-medium">{event.type}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Price:</span>
                  <span className="font-medium">{event.price === "Free" ? "Free Admission" : "Paid Event"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Expected Participants:</span>
                  <span className="font-medium">{event.participants}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

// Generate metadata for the page
export async function generateMetadata({ params }: EventPageProps) {
  const event = mockEvents.find(e => e.id === parseInt(params.id));
  
  if (!event) {
    return {
      title: "Event Not Found",
    };
  }

  return {
    title: `${event.title} | EventHub`,
    description: event.description || `Join us for ${event.title}, a ${event.type.toLowerCase()} organized by ${event.organizer}.`,
  };
}

// Generate static params for pre-rendering
export async function generateStaticParams() {
  return mockEvents.map(event => ({
    id: event.id.toString(),
  }));
}