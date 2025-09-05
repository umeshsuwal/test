
import { NextRequest, NextResponse } from 'next/server'

const events = [
  {
    id: 1,
    title: "React Hackathon 2024",
    organizer: "TU Tech Club",
    startDate: "2024-03-15",
    endDate: "2024-03-15",
    startTime: "09:00",
    endTime: "18:00",
    location: "Tribhuvan University, Kirtipur, Kathmandu",
    participants: 156,
    capacity: 200,
    type: "hackathon",
    price: "Free",
    image: "/images/image1.png",
  },
  {
    id: 2,
    title: "AI & Machine Learning Workshop",
    organizer: "KU AI Society",
    startDate: "2024-03-20",
    endDate: "2024-03-20",
    startTime: "14:00",
    endTime: "17:00",
    location: "Kathmandu University, Dhulikhel",
    participants: 67,
    capacity: 80,
    type: "workshop",
    price: "NPR 500",
    image: "/images/image2.png",
  },
  {
    id: 3,
    title: "Startup Pitch Competition",
    organizer: "NEC Entrepreneurship Cell",
    startDate: "2024-03-25",
    endDate: "2024-03-25",
    startTime: "10:00",
    endTime: "16:00",
    location: "Nepal Engineering College, Changunarayan",
    participants: 89,
    capacity: 150,
    type: "competition",
    price: "Free",
    image: "/images/image3.png",
  },
  {
    id: 4,
    title: "Web Development Bootcamp",
    organizer: "Tech Learners Nepal",
    startDate: "2024-04-05",
    endDate: "2024-04-06",
    startTime: "10:00",
    endTime: "17:00",
    location: "Online",
    participants: 120,
    capacity: 200,
    type: "workshop",
    price: "NPR 1,000",
    image: "/images/image4.png",
  },
  {
    id: 5,
    title: "Data Science Conference",
    organizer: "Nepal Data Science Community",
    startDate: "2024-04-12",
    endDate: "2024-04-12",
    startTime: "09:00",
    endTime: "17:30",
    location: "Hotel Yak & Yeti, Kathmandu",
    participants: 45,
    capacity: 100,
    type: "conference",
    price: "NPR 2,000",
    image: "/images/image5.png",
  },
  {
    id: 6,
    title: "Mobile App Development Hackathon",
    organizer: "Android Developers Nepal",
    startDate: "2024-04-20",
    endDate: "2024-04-20",
    startTime: "08:00",
    endTime: "20:00",
    location: "ICTD Building, Pulchowk",
    participants: 75,
    capacity: 100,
    type: "hackathon",
    price: "Free",
    image: "/images/image6.png",
  }
]

export async function GET(request: NextRequest) {
  try {
    return NextResponse.json(events)
  } catch (err) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}