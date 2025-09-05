import { Users, Upload } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { TeamMember } from "../../page"

interface TeamDetailsStepProps {
  teamMembers: TeamMember[];
  onTeamMemberChange: (index: number, field: keyof TeamMember, value: string | File) => void;
  onResumeUpload: (index: number, e: React.ChangeEvent<HTMLInputElement>) => void;
  prevStep: () => void;
  nextStep: () => void;
}

export default function TeamDetailsStep({ 
  teamMembers, 
  onTeamMemberChange, 
  onResumeUpload,
  prevStep, 
  nextStep 
}: TeamDetailsStepProps) {
  return (
    <div className="space-y-4">
      <h3 className="font-medium text-slate-700 flex items-center">
        <Users className="h-5 w-5 mr-2" /> Team Member Details
      </h3>
      
      <div className="text-sm text-slate-600 mb-4">
        Please provide details for all team members. Each member must upload their CV.
      </div>
      
      {teamMembers.map((member, index) => (
        <div key={index} className="bg-slate-50 p-4 rounded-lg space-y-4">
          <h4 className="font-medium text-slate-700">Team Member {index + 1}</h4>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor={`member-name-${index}`} className="text-slate-700 mb-2 block text-sm">
                Full Name *
              </Label>
              <Input
                id={`member-name-${index}`}
                value={member.name}
                onChange={(e) => onTeamMemberChange(index, 'name', e.target.value)}
                placeholder="Full name"
                required
                className="bg-white border-slate-300 focus:border-blue-500 rounded-lg"
              />
            </div>
            
            <div>
              <Label htmlFor={`member-email-${index}`} className="text-slate-700 mb-2 block text-sm">
                Email Address *
              </Label>
              <Input
                id={`member-email-${index}`}
                type="email"
                value={member.email}
                onChange={(e) => onTeamMemberChange(index, 'email', e.target.value)}
                placeholder="Email address"
                required
                className="bg-white border-slate-300 focus:border-blue-500 rounded-lg"
              />
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor={`member-phone-${index}`} className="text-slate-700 mb-2 block text-sm">
                Phone Number *
              </Label>
              <Input
                id={`member-phone-${index}`}
                value={member.phone}
                onChange={(e) => onTeamMemberChange(index, 'phone', e.target.value)}
                placeholder="Phone number"
                required
                className="bg-white border-slate-300 focus:border-blue-500 rounded-lg"
              />
            </div>
            
            <div>
              <Label htmlFor={`member-role-${index}`} className="text-slate-700 mb-2 block text-sm">
                Role in Team *
              </Label>
              <Input
                id={`member-role-${index}`}
                value={member.role}
                onChange={(e) => onTeamMemberChange(index, 'role', e.target.value)}
                placeholder="e.g., Frontend Developer, Designer"
                required
                className="bg-white border-slate-300 focus:border-blue-500 rounded-lg"
              />
            </div>
          </div>
          
          <div>
            <Label htmlFor={`member-resume-${index}`} className="text-slate-700 mb-2 block text-sm">
              Upload CV/Resume (PDF) *
            </Label>
            <div className="flex items-center">
              <Label 
                htmlFor={`member-resume-${index}`}
                className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-slate-300 rounded-lg cursor-pointer bg-white hover:bg-slate-50"
              >
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  <Upload className="w-8 h-8 mb-3 text-slate-500" />
                  <p className="mb-2 text-sm text-slate-500">
                    <span className="font-semibold">Click to upload</span> or drag and drop
                  </p>
                  <p className="text-xs text-slate-500">PDF (Max. 5MB)</p>
                </div>
                <Input 
                  id={`member-resume-${index}`} 
                  type="file" 
                  className="hidden" 
                  accept=".pdf"
                  onChange={(e) => onResumeUpload(index, e)}
                  required
                />
              </Label>
            </div>
            {member.resume && (
              <p className="text-sm text-green-600 mt-2">File uploaded: {(member.resume as File).name}</p>
            )}
          </div>
        </div>
      ))}
      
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