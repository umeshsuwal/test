import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { RegistrationData } from "../../page"

interface HackathonStepProps {
  registrationData: RegistrationData;
  onInputChange: (field: keyof RegistrationData, value: string) => void;
  teamSize: number;
  onTeamSizeChange: (value: string) => void;
  prevStep: () => void;
  nextStep: () => void;
}

export default function HackathonStep({ 
  registrationData, 
  onInputChange, 
  teamSize,
  onTeamSizeChange,
  prevStep, 
  nextStep 
}: HackathonStepProps) {
  return (
    <div className="space-y-4">
      <h3 className="font-medium text-slate-700">Hackathon Information</h3>
      
      <div className="space-y-4">
        <div>
          <Label htmlFor="teamName" className="text-slate-700 mb-2 block text-sm">
            Team Name *
          </Label>
          <Input
            id="teamName"
            value={registrationData.teamName}
            onChange={(e) => onInputChange("teamName", e.target.value)}
            placeholder="Enter your team name"
            required
            className="bg-white border-slate-300 focus:border-blue-500 rounded-lg"
          />
        </div>
        
        <div>
          <Label htmlFor="teamSize" className="text-slate-700 mb-2 block text-sm">
            Team Size *
          </Label>
          <Select onValueChange={onTeamSizeChange} value={teamSize.toString()}>
            <SelectTrigger className="bg-white border-slate-300 focus:border-blue-500 rounded-lg">
              <SelectValue placeholder="Select team size" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1">Solo (1 person)</SelectItem>
              <SelectItem value="2">2 people</SelectItem>
              <SelectItem value="3">3 people</SelectItem>
              <SelectItem value="4">4 people</SelectItem>
              <SelectItem value="5">5 people</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div>
          <Label htmlFor="projectIdea" className="text-slate-700 mb-2 block text-sm">
            Project Idea (Brief) *
          </Label>
          <Textarea
            id="projectIdea"
            value={registrationData.projectIdea}
            onChange={(e) => onInputChange("projectIdea", e.target.value)}
            placeholder="Briefly describe your project idea"
            className="bg-white border-slate-300 focus:border-blue-500 rounded-lg"
            rows={3}
            required
          />
        </div>
        
        <div>
          <Label htmlFor="technologies" className="text-slate-700 mb-2 block text-sm">
            Preferred Technologies
          </Label>
          <Input
            id="technologies"
            value={registrationData.technologies}
            onChange={(e) => onInputChange("technologies", e.target.value)}
            placeholder="List any technologies you plan to use (optional)"
            className="bg-white border-slate-300 focus:border-blue-500 rounded-lg"
          />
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
          Next: Team Details
        </Button>
      </div>
    </div>
  );
}