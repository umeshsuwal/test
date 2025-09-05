"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import EventHeader from "./components/EventHeader"
import EventDetails from "./components/EventDetails"
import RegistrationSidebar from "./components/RegistrationSidebar"
import RegistrationModal from "./components/RegistrationModal"
import PageHeader from "./components/PageHeader"
import LoadingSpinner from "./components/LoadingSpinner"
import ErrorMessage from "./components/ErrorMessage"

interface ApiEvent {
  id: number
  title: string
  organizer: string
  location: string
  participants: number
  capacity: number
  type: string
  price: string
  image: string
  description: string
  aboutEvent: string
  whatToExpect: string[]
  requirements: string[]
  prizes: string[]
  startDate: string
  endDate: string
  startTime: string
  endTime: string
}

// Define the event interface for component usage
export interface Event {
  id: number
  title: string
  organizer: string
  location: string
  participants: number
  capacity: number
  type: string
  category: string // This is what RegistrationModal expects
  price?: number | string
  isPaid?: boolean
  image: string
  description: string
  aboutEvent: string
  whatToExpect: string[]
  requirements: string[]
  prizes: string[]
  startDate: string
  endDate: string
  startTime: string
  endTime: string
}

export interface TeamMember {
  name: string
  email: string
  phone: string
  role: string
  resume: File | null
}

export interface RegistrationData {
  firstName: string
  lastName: string
  email: string
  phone: string
  college: string
  teamName: string
  teamSize: string
  projectIdea: string
  technologies: string
  experienceLevel: string
  tools: string
  laptop: string
  profession: string
  organization: string
  position: string
  dietary: string
  expectations: string
  source: string
  communications: string
  otherCollege: string
  skills: string
  paymentMethod?: string
  // New fields for explicit event start/end times
  startDate: string
  endDate: string
  startTime: string
  endTime: string
}

export default function EventDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter()
  const [resolvedParams, setResolvedParams] = useState<{ id: string } | null>(null)
  const [eventData, setEventData] = useState<Event | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isRegistering, setIsRegistering] = useState(false)
  const [showRegistrationModal, setShowRegistrationModal] = useState(false)
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([
    { name: '', email: '', phone: '', role: '', resume: null }
  ])
  const [registrationData, setRegistrationData] = useState<RegistrationData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    college: "",
    teamName: "",
    teamSize: "1",
    projectIdea: "",
    technologies: "",
    experienceLevel: "",
    tools: "",
    laptop: "",
    profession: "",
    organization: "",
    position: "",
    dietary: "",
    expectations: "",
    source: "",
    communications: "false",
    otherCollege: "",
    skills: "",
  startDate: "",
  endDate: "",
  startTime: "",
  endTime: "",
  })

  useEffect(() => {
    // Resolve the params promise
    const resolveParams = async () => {
      const resolved = await params
      setResolvedParams(resolved)
    }
    
    resolveParams()
  }, [params])

  useEffect(() => {
    const fetchEventData = async () => {
      if (!resolvedParams) return
      
      try {
        setLoading(true)
        const response = await fetch(`/api/events/${resolvedParams.id}`)
        
        if (!response.ok) {
          throw new Error('Failed to fetch event data')
        }
        
        const apiEvent: ApiEvent = await response.json()

        // Map API event data to component event format
        const event: Event = {
          ...apiEvent,
          category: apiEvent.type.toLowerCase(), // Map type to category
        }

        setEventData(event)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred')
      } finally {
        setLoading(false)
      }
    }

    fetchEventData()
  }, [resolvedParams])

  const handleRegistration = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsRegistering(true)

    // Prepare form data for submission (including files)
    const formData = new FormData()
    
    // Add all registration data to formData
    Object.entries(registrationData).forEach(([key, value]) => {
      formData.append(key, value)
    })
    
    // Add team members and their resumes
    teamMembers.forEach((member, index) => {
      formData.append(`teamMember_${index}_name`, member.name)
      formData.append(`teamMember_${index}_email`, member.email)
      formData.append(`teamMember_${index}_phone`, member.phone)
      formData.append(`teamMember_${index}_role`, member.role)
      if (member.resume) {
        formData.append(`teamMember_${index}_resume`, member.resume)
      }
    })

    // Add event ID
    if (resolvedParams) {
      formData.append('eventId', resolvedParams.id)
    }

    // Simulate API call with form data
    try {
      // In a real application, you would send formData to your API endpoint
      console.log("Registration data:", Object.fromEntries(formData.entries()))
      
      await new Promise((resolve) => setTimeout(resolve, 2000))
      
      // Close modal and redirect to success page
      setShowRegistrationModal(false)
      if (resolvedParams) {
        router.push(`/events/${resolvedParams.id}/success`)
      }
    } catch (err) {
      setError("Registration failed. Please try again.")
    } finally {
      setIsRegistering(false)
    }
  }

  const handleInputChange = (field: keyof RegistrationData, value: string) => {
    setRegistrationData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  // Function to update team members (for hackathon events)
  const handleTeamMembersChange = (members: TeamMember[]) => {
    setTeamMembers(members)
  }

  if (loading) {
    return <LoadingSpinner />
  }

  if (error || !eventData) {
    return <ErrorMessage error={error || "Event not found"} />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <PageHeader eventId={eventData.id} eventTitle={eventData.title} />
      
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            <EventHeader eventData={eventData} />
            <EventDetails eventData={eventData} />
          </div>

          {/* Registration Sidebar */}
          <RegistrationSidebar 
            eventData={eventData} 
            onRegisterClick={() => setShowRegistrationModal(true)} 
          />
        </div>
      </div>

      {/* Registration Modal */}
      <RegistrationModal
        isOpen={showRegistrationModal}
        onClose={() => setShowRegistrationModal(false)}
        eventData={eventData}
        registrationData={registrationData}
        onInputChange={handleInputChange}
        onRegister={handleRegistration}
        isRegistering={isRegistering}
        onTeamMembersChange={handleTeamMembersChange}
      />
    </div>
  )
}