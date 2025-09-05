import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { RegistrationData } from "../../page"

interface WorkshopStepProps {
  registrationData: RegistrationData;
  onInputChange: (field: keyof RegistrationData, value: string) => void;
  prevStep: () => void;
  nextStep: () => void;
}

export default function WorkshopStep({ 
  registrationData, 
  onInputChange, 
  prevStep, 
  nextStep 
}: WorkshopStepProps) {
  return (
    <div className="space-y-4">
      <h3 className="font-medium text-slate-700">Workshop Information</h3>
      
      <div className="space-y-4">
        <div>
          <Label htmlFor="experienceLevel" className="text-slate-700 mb-2 block text-sm">
            Experience Level *
          </Label>
          <Select 
            value={registrationData.experienceLevel} 
            onValueChange={(value) => onInputChange("experienceLevel", value)}
          >
            <SelectTrigger className="bg-white border-slate-300 focus:border-blue-500 rounded-lg">
              <SelectValue placeholder="Select your experience level" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="beginner">Beginner</SelectItem>
              <SelectItem value="intermediate">Intermediate</SelectItem>
              <SelectItem value="advanced">Advanced</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div>
          <Label htmlFor="tools" className="text-slate-700 mb-2 block text-sm">
            Tools/Software Familiarity
          </Label>
          <Input
            id="tools"
            value={registrationData.tools}
            onChange={(e) => onInputChange("tools", e.target.value)}
            placeholder="List any tools or software you're familiar with"
            className="bg-white border-slate-300 focus:border-blue-500 rounded-lg"
          />
        </div>
        
        <div>
          <Label htmlFor="laptop" className="text-slate-700 mb-2 block text-sm">
            Will you bring a laptop? *
          </Label>
          <Select 
            value={registrationData.laptop} 
            onValueChange={(value) => onInputChange("laptop", value)}
          >
            <SelectTrigger className="bg-white border-slate-300 focus:border-blue-500 rounded-lg">
              <SelectValue placeholder="Select an option" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="yes">Yes, I will bring my laptop</SelectItem>
              <SelectItem value="no">No, I need assistance</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div>
          <Label htmlFor="expectations" className="text-slate-700 mb-2 block text-sm">
            What do you hope to learn from this workshop? *
          </Label>
          <Input
            id="expectations"
            value={registrationData.expectations}
            onChange={(e) => onInputChange("expectations", e.target.value)}
            placeholder="Tell us what specific skills you want to acquire..."
            className="bg-white border-slate-300 focus:border-blue-500 rounded-lg"
            required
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
          Review & Submit
        </Button>
      </div>
    </div>
  );
}