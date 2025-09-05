import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { RegistrationData, TeamMember } from "../../page"

interface ReviewStepProps {
  registrationData: RegistrationData;
  eventType: string;
  teamMembers: TeamMember[];
  onInputChange: (field: keyof RegistrationData, value: string) => void;
  prevStep: () => void;
  isRegistering: boolean;
  onRegister: (e: React.FormEvent) => void;
}

export default function ReviewStep({ 
  registrationData, 
  eventType, 
  teamMembers,
  onInputChange, 
  prevStep, 
  isRegistering 
}: ReviewStepProps) {
  return (
    <div className="space-y-4">
      <h3 className="font-medium text-slate-700">Review Your Information</h3>
      
      <div className="bg-slate-50 p-4 rounded-lg space-y-3">
        <div className="flex justify-between">
          <span className="text-slate-600">Name:</span>
          <span className="font-medium">{registrationData.firstName} {registrationData.lastName}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-600">Email:</span>
          <span className="font-medium">{registrationData.email}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-600">Phone:</span>
          <span className="font-medium">{registrationData.phone}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-600">College:</span>
          <span className="font-medium">{registrationData.college}</span>
        </div>

        {/* Show start/end date & time if provided */}
        {(registrationData as any).startDate && (
          <div className="flex justify-between">
            <span className="text-slate-600">Start Date:</span>
            <span className="font-medium">{(registrationData as any).startDate}</span>
          </div>
        )}

        {(registrationData as any).endDate && (
          <div className="flex justify-between">
            <span className="text-slate-600">End Date:</span>
            <span className="font-medium">{(registrationData as any).endDate}</span>
          </div>
        )}

        {(registrationData as any).startTime && (
          <div className="flex justify-between">
            <span className="text-slate-600">Start Time:</span>
            <span className="font-medium">{(registrationData as any).startTime}</span>
          </div>
        )}

        {(registrationData as any).endTime && (
          <div className="flex justify-between">
            <span className="text-slate-600">End Time:</span>
            <span className="font-medium">{(registrationData as any).endTime}</span>
          </div>
        )}
        
        {/* Event-specific review fields */}
        {eventType.includes('hackathon') && registrationData.teamName && (
          <div className="flex justify-between">
            <span className="text-slate-600">Team Name:</span>
            <span className="font-medium">{registrationData.teamName}</span>
          </div>
        )}
        
        {eventType.includes('hackathon') && registrationData.projectIdea && (
          <div>
            <span className="text-slate-600 block mb-1">Project Idea:</span>
            <span className="font-medium">{registrationData.projectIdea}</span>
          </div>
        )}
        
        {(eventType.includes('seminar') || eventType.includes('conference')) && registrationData.profession && (
          <div className="flex justify-between">
            <span className="text-slate-600">Profession:</span>
            <span className="font-medium capitalize">{registrationData.profession}</span>
          </div>
        )}
        
        {(eventType.includes('seminar') || eventType.includes('conference')) && registrationData.organization && (
          <div className="flex justify-between">
            <span className="text-slate-600">Organization:</span>
            <span className="font-medium">{registrationData.organization}</span>
          </div>
        )}
        
        {eventType.includes('workshop') && registrationData.experienceLevel && (
          <div className="flex justify-between">
            <span className="text-slate-600">Experience Level:</span>
            <span className="font-medium capitalize">{registrationData.experienceLevel}</span>
          </div>
        )}
        
        {registrationData.expectations && (
          <div>
            <span className="text-slate-600 block mb-1">Expectations:</span>
            <span className="font-medium">{registrationData.expectations}</span>
          </div>
        )}
        
        {/* Team members for hackathon */}
        {eventType.includes('hackathon') && teamMembers.length > 0 && (
          <div className="mt-4 pt-4 border-t border-slate-200">
            <h4 className="font-medium text-slate-700 mb-2">Team Members:</h4>
            {teamMembers.map((member, index) => (
              <div key={index} className="mb-2 last:mb-0">
                <span className="text-slate-600 block">Member {index + 1}:</span>
                <span className="font-medium">{member.name} ({member.role})</span>
              </div>
            ))}
          </div>
        )}
      </div>
      
      <div className="flex items-start mt-2">
        <input
          type="checkbox"
          id="terms"
          required
          className="mt-1 mr-2"
        />
        <Label htmlFor="terms" className="text-slate-600 text-sm">
          I agree to the Terms of Service and Privacy Policy. I understand that my data will be used for event purposes and may be shared with event partners.
        </Label>
      </div>
      
      <div className="flex items-start mt-2">
        <input
          type="checkbox"
          id="communications"
          className="mt-1 mr-2"
          checked={registrationData.communications === 'true'}
          onChange={(e) => onInputChange("communications", e.target.checked.toString())}
        />
        <Label htmlFor="communications" className="text-slate-600 text-sm">
          I would like to receive updates about future events and opportunities.
        </Label>
      </div>
      
      <div className="flex justify-between mt-6">
        <Button 
          type="button" 
          onClick={prevStep}
          variant="outline"
          className="border-slate-300 text-slate-700 rounded-lg px-6"
        >
          Back
        </Button>
        <Button
          type="submit"
          className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white py-2 px-6 text-base font-medium rounded-lg shadow-md"
          disabled={isRegistering}
        >
          {isRegistering ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              Registering...
            </>
          ) : (
            "Complete Registration"
          )}
        </Button>
      </div>
    </div>
  );
}