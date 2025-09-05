import { NextRequest, NextResponse } from 'next/server';

// Mock data with the new structure including startDate, endDate, startTime, endTime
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
    image: "/img1.png",
    description: "Join the biggest React hackathon in Nepal and build amazing web applications. This 9-hour intensive coding event will test your skills and creativity while providing opportunities to network with fellow developers and learn from industry experts.",
    aboutEvent: "The React Hackathon 2024 is designed for developers of all skill levels who are passionate about building innovative web applications using React. Whether you're a beginner looking to learn or an experienced developer wanting to showcase your skills, this event is perfect for you.",
    whatToExpect: [
      "9 hours of intensive coding and development",
      "Team formation sessions for solo participants",
      "Mentorship from industry professionals",
      "Networking opportunities with fellow developers",
      "Exciting prizes worth NPR 50,000",
      "Free meals and refreshments throughout the day",
    ],
    requirements: [
      "Basic knowledge of React and JavaScript",
      "Laptop with development environment setup",
      "Enthusiasm to learn and build amazing projects",
    ],
    prizes: ["NPR 25,000 - First Place", "NPR 15,000 - Second Place", "NPR 10,000 - Third Place"],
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
    image: "/img2.png",
    description: "Learn the fundamentals of AI and Machine Learning in this hands-on workshop. Perfect for beginners and intermediate learners interested in data science and artificial intelligence.",
    aboutEvent: "This workshop is designed to provide participants with practical knowledge of AI and ML concepts. You'll work on real datasets and build simple predictive models using Python and popular ML libraries.",
    whatToExpect: [
      "Hands-on coding sessions with Python",
      "Introduction to popular ML libraries (scikit-learn, TensorFlow)",
      "Real-world dataset processing and analysis",
      "Building and evaluating predictive models",
      "Certificate of participation",
      "Networking with AI enthusiasts",
    ],
    requirements: [
      "Basic programming knowledge (Python preferred)",
      "Laptop with Python installed",
      "Curiosity to learn about AI/ML",
    ],
    prizes: [],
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
    image: "/img3.png",
    description: "Pitch your startup idea to a panel of investors and industry experts. Win funding, mentorship, and opportunities to grow your business.",
    aboutEvent: "This competition is open to all aspiring entrepreneurs with innovative business ideas. Whether you're at the ideation stage or already have a prototype, this is your chance to get valuable feedback and potential investment.",
    whatToExpect: [
      "5-minute pitch presentation to judges",
      "Q&A session with industry experts",
      "Networking with investors and mentors",
      "Feedback on your business model",
      "Opportunity to win seed funding",
      "Media coverage for top participants",
    ],
    requirements: [
      "Innovative business idea or startup",
      "Presentation deck (5-10 slides)",
      "Clear problem-solution approach",
    ],
    prizes: ["NPR 1,00,000 - First Prize", "NPR 50,000 - Second Prize", "NPR 25,000 - Third Prize", "Mentorship opportunities for all finalists"],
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
    image: "/img4.png",
    description: "A comprehensive 2-day bootcamp covering modern web development technologies including HTML5, CSS3, JavaScript, and React.",
    aboutEvent: "This bootcamp is designed for beginners who want to kickstart their web development journey. Learn from industry professionals and build your first web application.",
    whatToExpect: [
      "Hands-on coding exercises",
      "Live project building session",
      "Q&A with experienced developers",
      "Career guidance in web development",
      "Certificate of completion",
      "Access to learning resources",
    ],
    requirements: [
      "Basic computer knowledge",
      "Laptop with code editor installed",
      "Stable internet connection",
    ],
    prizes: [],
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
    image: "/img2.png",
    description: "Join leading data scientists and analysts from Nepal and abroad to discuss the latest trends, tools, and techniques in data science.",
    aboutEvent: "This conference brings together data professionals, researchers, and enthusiasts to share knowledge, network, and explore opportunities in the growing field of data science.",
    whatToExpect: [
      "Keynote speeches from industry leaders",
      "Technical workshops and tutorials",
      "Panel discussions on AI ethics",
      "Networking with data professionals",
      "Poster presentation session",
      "Career opportunities in data science",
    ],
    requirements: [
      "Interest in data science and analytics",
      "Professional background (optional but preferred)",
    ],
    prizes: [],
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
    image: "/img1.png",
    description: "Build innovative mobile applications using Android or Flutter in this 12-hour hackathon. Solve real-world problems with technology.",
    aboutEvent: "This hackathon challenges participants to create mobile apps that address social, economic, or environmental issues. Work individually or in teams to build your solution.",
    whatToExpect: [
      "12 hours of intensive coding",
      "Mentorship from experienced app developers",
      "API and tool workshops",
      "Networking with mobile developers",
      "Prizes for most innovative apps",
      "Food and refreshments provided",
    ],
    requirements: [
      "Basic knowledge of mobile development",
      "Laptop with development environment",
      "Android phone for testing (optional)",
    ],
    prizes: ["NPR 30,000 - Best Overall App", "NPR 20,000 - Most Innovative Idea", "NPR 15,000 - Best UI/UX Design", "Special prizes from sponsors"],
  }
];

type Params = Promise<{ destinationId: string }>;

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const {id} = await params
    const eventId = parseInt(id);
    const event = events.find(e => e.id === eventId);
    
    if (!event) {
      return NextResponse.json({ error: 'Event not found' }, { status: 404 });
    }
    
    return NextResponse.json(event);
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}