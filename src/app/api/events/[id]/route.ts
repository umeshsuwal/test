import { NextRequest, NextResponse } from 'next/server';

// Expanded events with detailed fields
const events = [
  {
    id: 1,
    title: "React Summit 2025",
    organizer: "React Developers Community",
    startDate: "2025-09-15",
    startTime: "09:00",
    location: "San Francisco Convention Center",
    capacity: 500,
    participants: 450,
    type: "Conference",
    price: "1000",
    isPaid: true,
    image: "/images/image1.png",
    description:
      "The largest React conference of 2025 bringing together developers, companies, and thought leaders to discuss the latest trends in React and frontend development.",
    aboutEvent:
      "React Summit 2025 is a full-day conference where participants will explore React ecosystem updates, best practices, and case studies from global companies. It’s a must-attend for frontend developers and tech enthusiasts.",
    whatToExpect: [
      "Keynote talks from industry leaders",
      "Workshops on React 19 and server components",
      "Panel discussions on frontend performance",
      "Networking with 500+ developers",
      "Expo area with sponsor booths",
    ],
    requirements: [
      "Basic to advanced knowledge of React",
      "Conference ticket purchase",
      "Laptop (optional for workshop participation)",
    ],
    prizes: [],
  },
  {
    id: 2,
    title: "AWS Cloud Day",
    organizer: "Amazon Web Services",
    startDate: "2025-10-22",
    startTime: "10:00",
    location: "Seattle Tech Hub",
    capacity: 200,
    participants: 70,
    type: "Workshop",
    price: "Free",
    isPaid: false,
    image: "/images/image2.png",
    description:
      "A one-day hands-on workshop to explore AWS cloud services, architecture, and deployment strategies for modern applications.",
    aboutEvent:
      "AWS Cloud Day provides practical sessions for developers, DevOps engineers, and cloud architects. Learn directly from AWS experts and get hands-on with key services.",
    whatToExpect: [
      "Guided labs on AWS services",
      "Introduction to serverless computing",
      "Best practices in cloud security",
      "Hands-on deployment exercises",
      "Certificate of participation",
    ],
    requirements: [
      "Basic knowledge of cloud computing",
      "AWS Free Tier account setup",
      "Laptop with internet connection",
    ],
    prizes: [],
  },
  {
    id: 3,
    title: "Python Data Science Workshop",
    organizer: "Data Science Association",
    startDate: "2025-09-25",
    startTime: "13:30",
    location: "New York Innovation Center",
    capacity: 100,
    participants: 80,
    type: "Workshop",
    price: "500",
    isPaid: true,
    image: "/images/image3.png",
    description:
      "Hands-on workshop to learn Python-based data science workflows including data cleaning, visualization, and model building.",
    aboutEvent:
      "This workshop is designed for beginners and intermediate learners interested in data science. Work with real datasets and popular Python libraries to build your first predictive models.",
    whatToExpect: [
      "Introduction to pandas, NumPy, and matplotlib",
      "Data preprocessing techniques",
      "Building regression and classification models",
      "Evaluating ML models",
      "Networking with data science enthusiasts",
    ],
    requirements: [
      "Basic knowledge of Python",
      "Laptop with Anaconda or Python installed",
      "Enthusiasm to learn data science",
    ],
    prizes: [],
  },
  {
    id: 4,
    title: "DevOps Conference",
    organizer: "DevOps Institute",
    startDate: "2025-09-12",
    startTime: "08:45",
    location: "Austin Convention Center",
    capacity: 600,
    participants: 450,
    type: "Conference",
    price: "1500",
    isPaid: true,
    image: "/images/image4.png",
    description:
      "An international conference dedicated to DevOps practices, CI/CD, automation, and cloud-native solutions.",
    aboutEvent:
      "The DevOps Conference is a premier event that brings together professionals from around the world to explore the latest advancements in DevOps culture, tools, and methodologies.",
    whatToExpect: [
      "Talks from global DevOps experts",
      "Workshops on CI/CD pipelines",
      "Hands-on Kubernetes sessions",
      "Panel discussions on DevSecOps",
      "Job fair for DevOps professionals",
    ],
    requirements: [
      "Interest in DevOps practices",
      "Conference ticket",
      "Laptop for workshop participation",
    ],
    prizes: [],
  },
  {
    id: 5,
    title: "UI/UX Design Sprint",
    organizer: "Design Thinking Group",
    startDate: "2025-09-28",
    startTime: "09:30",
    location: "Chicago Design Hub",
    capacity: 150,
    participants: 60,
    type: "Workshop",
    price: "Free",
    isPaid: false,
    image: "/images/image5.png",
    description:
      "A creative sprint focused on improving user experiences through innovative UI/UX design approaches.",
    aboutEvent:
      "The UI/UX Design Sprint is an interactive workshop where participants collaborate to redesign existing apps and websites using design thinking principles.",
    whatToExpect: [
      "Hands-on design sprint activities",
      "Group brainstorming sessions",
      "Wireframing and prototyping",
      "Feedback from experienced designers",
      "Presentation of final designs",
    ],
    requirements: [
      "Interest in design thinking",
      "Laptop with Figma/Sketch/Adobe XD",
      "Basic knowledge of UI/UX principles",
    ],
    prizes: [],
  },
  {
    id: 6,
    title: "Blockchain Developers Meetup",
    organizer: "Blockchain Enthusiasts",
    startDate: "2025-11-18",
    startTime: "18:00",
    location: "Boston Tech Center",
    capacity: 200,
    participants: 120,
    type: "Meetup",
    price: "Free",
    isPaid: false,
    image: "/images/image6.png",
    description:
      "An evening meetup for blockchain developers to share projects, ideas, and future possibilities in decentralized technology.",
    aboutEvent:
      "This meetup provides a casual environment for blockchain enthusiasts and professionals to network, collaborate, and explore the latest in blockchain tech.",
    whatToExpect: [
      "Talks on latest blockchain frameworks",
      "Demos of decentralized applications",
      "Open networking session",
      "Lightning talks by participants",
      "Community announcements",
    ],
    requirements: [
      "Interest in blockchain technology",
      "Laptop (optional for coding demos)",
    ],
    prizes: [],
  },
  {
  id: 7,
  title: "Global Hackathon 2025",
  organizer: "Tech Innovators Hub",
  startDate: "2025-12-05",
  startTime: "09:00",
  location: "Silicon Valley Innovation Center",
  capacity: 300,
  participants: 250,
  type: "Hackathon",
  price: "Free",
  isPaid: false,
  image: "/images/image7.png",
  description:
    "A 12-hour global hackathon bringing together developers, designers, and entrepreneurs to solve real-world problems using technology.",
  aboutEvent:
    "Global Hackathon 2025 is a high-energy event where participants collaborate in teams to create innovative solutions in areas like sustainability, health tech, AI, and education. The event fosters creativity, networking, and hands-on problem-solving.",
  whatToExpect: [
    "12 hours of coding and collaboration",
    "Workshops on AI, blockchain, and web development",
    "Mentorship from industry experts",
    "Networking with fellow innovators",
    "Exciting demos and final presentations",
    "Food, drinks, and hackathon swag included"
  ],
  requirements: [
    "Basic to advanced coding skills (any language)",
    "Laptop with required development tools",
    "Team spirit and creativity"
  ],
  prizes: [
    "NPR 10,000 - First Prize",
    "NPR 5,000 - Second Prize",
    "NPR 2,500 - Third Prize",
  ]
},
];

type Params = Promise<{ destinationId: string }>;

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const eventId = parseInt(id);
    const event = events.find((e) => e.id === eventId);

    if (!event) {
      return NextResponse.json({ error: "Event not found" }, { status: 404 });
    }

    return NextResponse.json(event);
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
