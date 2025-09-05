interface EventHeaderProps {
  title: string;
  category: string;
  attendees: number;
  maxAttendees: number;
}

export default function EventHeader({ title, category, attendees, maxAttendees }: EventHeaderProps) {
  return (
    <div className="flex justify-between items-start mb-4">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">{title}</h1>
        <p className="text-blue-600 font-medium mt-1">{category}</p>
      </div>
      <div className="bg-blue-100 text-blue-800 text-sm font-semibold px-3 py-1 rounded-full">
        {attendees}/{maxAttendees} spots left
      </div>
    </div>
  );
}