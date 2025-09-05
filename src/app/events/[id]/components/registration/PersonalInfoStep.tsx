import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { RegistrationData } from "../../page"

interface PersonalInfoStepProps {
  registrationData: RegistrationData;
  onInputChange: (field: keyof RegistrationData, value: string) => void;
  nextStep: () => void;
}

export default function PersonalInfoStep({ 
  registrationData, 
  onInputChange, 
  nextStep 
}: PersonalInfoStepProps) {
  return (
    <div className="space-y-4">
      <h3 className="font-medium text-slate-700">Personal Information</h3>
      
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="firstName" className="text-slate-700 mb-2 block text-sm">
            First Name *
          </Label>
          <Input
            id="firstName"
            value={registrationData.firstName}
            onChange={(e) => onInputChange("firstName", e.target.value)}
            placeholder="First name"
            required
            className="bg-white border-slate-300 focus:border-blue-500 rounded-lg"
          />
        </div>
        
        <div>
          <Label htmlFor="lastName" className="text-slate-700 mb-2 block text-sm">
            Last Name *
          </Label>
          <Input
            id="lastName"
            value={registrationData.lastName}
            onChange={(e) => onInputChange("lastName", e.target.value)}
            placeholder="Last name"
            required
            className="bg-white border-slate-300 focus:border-blue-500 rounded-lg"
          />
        </div>
      </div>

      <div>
        <Label htmlFor="email" className="text-slate-700 mb-2 block text-sm">
          Email Address *
        </Label>
        <Input
          id="email"
          type="email"
          value={registrationData.email}
          onChange={(e) => onInputChange("email", e.target.value)}
          placeholder="Enter your email"
          required
          className="bg-white border-slate-300 focus:border-blue-500 rounded-lg"
        />
      </div>

      <div>
        <Label htmlFor="phone" className="text-slate-700 mb-2 block text-sm">
          Phone Number *
        </Label>
        <Input
          id="phone"
          value={registrationData.phone}
          onChange={(e) => onInputChange("phone", e.target.value)}
          placeholder="Enter your phone number"
          required
          className="bg-white border-slate-300 focus:border-blue-500 rounded-lg"
        />
      </div>

      <div>
        <Label htmlFor="college" className="text-slate-700 mb-2 block text-sm">
          College/University *
        </Label>
        <Input
          id="college"
          value={registrationData.college}
          onChange={(e) => onInputChange("college", e.target.value)}
          placeholder="Enter your college/university name"
          required
          className="bg-white border-slate-300 focus:border-blue-500 rounded-lg"
        />
      </div>
      
      <div className="flex justify-end mt-6">
        <Button 
          type="button" 
          onClick={nextStep}
          className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-6"
        >
          Next
        </Button>
      </div>
    </div>
  );
}