import { CheckCircle, Star, Trophy, Award } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Event } from "../page"

interface EventDetailsProps {
  eventData: Event
}

export default function EventDetails({ eventData }: EventDetailsProps) {
  return (
    <Card className="bg-white border-slate-200 shadow-sm rounded-xl">
      <CardHeader>
        <CardTitle className="text-xl text-slate-800">About the Event</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <p className="text-slate-700 leading-relaxed">{eventData.aboutEvent}</p>

        <div>
          <h4 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
            <Star className="w-5 h-5 text-amber-500" />
            What to Expect
          </h4>
          <ul className="space-y-3 mb-6">
            {eventData.whatToExpect.map((item, index) => (
              <li key={index} className="flex items-start gap-3 text-slate-700 p-2 rounded-lg bg-blue-50/50">
                <CheckCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-blue-600" />
            Requirements
          </h4>
          <ul className="space-y-3 mb-6">
            {eventData.requirements.map((req, index) => (
              <li key={index} className="flex items-start gap-3 text-slate-700 p-2 rounded-lg bg-blue-50/50">
                <CheckCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                <span>{req}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Conditionally render prizes section only if prizes exist */}
        {eventData.prizes && eventData.prizes.length > 0 && (
          <div>
            <h4 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
              <Trophy className="w-5 h-5 text-amber-500" />
              Prizes
            </h4>
            <ul className="space-y-3">
              {eventData.prizes.map((prize, index) => (
                <li key={index} className="flex items-start gap-3 text-slate-700 p-3 rounded-lg bg-amber-50/50">
                  <Award className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                  <span className="font-medium">{prize}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  )
}