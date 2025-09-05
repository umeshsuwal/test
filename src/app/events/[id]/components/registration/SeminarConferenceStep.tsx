import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { RegistrationData } from "../../page"

interface SeminarConferenceStepProps {
  registrationData: RegistrationData;
  onInputChange: (field: keyof RegistrationData, value: string) => void;
  prevStep: () => void;
  nextStep: () => void;
}

export default function SeminarConferenceStep({ 
  registrationData, 
  onInputChange, 
  prevStep, 
  nextStep 
}: SeminarConferenceStepProps) {
  return (
    <div className="space-y-4">
      <h3 className="font-medium text-slate-700">Professional Information</h3>
      
      <div className="space-y-4">
        <div>
          <Label htmlFor="profession" className="text-slate-700 mb-2 block text-sm">
            Profession/Occupation *
          </Label>
          <Select 
            value={registrationData.profession} 
            onValueChange={(value) => onInputChange("profession", value)}
          >
            <SelectTrigger className="bg-white border-slate-300 focus:border-blue-500 rounded-lg">
              <SelectValue placeholder="Select your profession" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="student">Student</SelectItem>
              <SelectItem value="professional">Working Professional</SelectItem>
              <SelectItem value="faculty">Faculty/Researcher</SelectItem>
              <SelectItem value="entrepreneur">Entrepreneur</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div>
          <Label htmlFor="organization" className="text-slate-700 mb-2 block text-sm">
            Organization/Company *
          </Label>
          <Input
            id="organization"
            value={registrationData.organization}
            onChange={(e) => onInputChange("organization", e.target.value)}
            placeholder="Enter your organization name"
            className="bg-white border-slate-300 focus:border-blue-500 rounded-lg"
            required
          />
        </div>
        
        <div>
          <Label htmlFor="position" className="text-slate-700 mb-2 block text-sm">
            Position/Role
          </Label>
          <Input
            id="position"
            value={registrationData.position}
            onChange={(e) => onInputChange("position", e.target.value)}
            placeholder="Enter your position or role"
            className="bg-white border-slate-300 focus:border-blue-500 rounded-lg"
          />
        </div>
        
        <div>
          <Label htmlFor="expectations" className="text-slate-700 mb-2 block text-sm">
            What topics are you most interested in? *
          </Label>
          <Input
            id="expectations"
            value={registrationData.expectations}
            onChange={(e) => onInputChange("expectations", e.target.value)}
            placeholder="Tell us which seminar topics interest you most..."
            className="bg-white border-slate-300 focus:border-blue-500 rounded-lg"
            required
          />
        </div>
        
        <div>
          <Label htmlFor="source" className="text-slate-700 mb-2 block text-sm">
            How did you hear about this event?
          </Label>
          <Select 
            value={registrationData.source} 
            onValueChange={(value) => onInputChange("source", value)}
          >
            <SelectTrigger className="bg-white border-slate-300 focus:border-blue-500 rounded-lg">
              <SelectValue placeholder="Select an option" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="social-media">Social Media</SelectItem>
              <SelectItem value="friend">Friend/Colleague</SelectItem>
              <SelectItem value="email">Email Newsletter</SelectItem>
              <SelectItem value="website">University Website</SelectItem>
              <SelectItem value="poster">Poster/Flyer</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>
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
          type="button" 
          onClick={nextStep}
          className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-6"
        >
          Review & Submit
        </Button>
      </div>
    </div>
  );
}