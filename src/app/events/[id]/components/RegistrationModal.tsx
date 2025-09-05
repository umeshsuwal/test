"use client"

import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Event, RegistrationData, TeamMember } from "../page"
import { useState } from "react"

import ProgressSteps from "./registration/ProgressSteps"
import PersonalInfoStep from "./registration/PersonalInfoStep"
import HackathonStep from "./registration/HackathonStep"
import WorkshopStep from "./registration/WorkshopStep"
import SeminarConferenceStep from "./registration/SeminarConferenceStep"
import TeamDetailsStep from "./registration/TeamDetailsStep"
import ReviewStep from "./registration/ReviewStep"
import PaymentStep from "./registration/PaymentStep"

interface RegistrationModalProps {
  isOpen: boolean
  onClose: () => void
  eventData: Event
  registrationData: RegistrationData
  onInputChange: (field: keyof RegistrationData, value: string) => void
  onRegister: (e: React.FormEvent) => void
  isRegistering: boolean
  onTeamMembersChange: (members: TeamMember[]) => void
}

export default function RegistrationModal({
  isOpen,
  onClose,
  eventData,
  registrationData,
  onInputChange,
  onRegister,
  isRegistering,
  onTeamMembersChange
}: RegistrationModalProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [teamSize, setTeamSize] = useState(1);
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([
    { name: '', email: '', phone: '', role: '', resume: null }
  ]);
  
  // Determine event type for conditional fields
  const eventType = eventData.category?.toLowerCase() || 'general';
  const price = Number(eventData.price) || 0;
  const isPaidEvent = eventData.isPaid ?? price > 0;

  const nextStep = () => setCurrentStep(prev => prev + 1);
  const prevStep = () => setCurrentStep(prev => prev - 1);

  const handleTeamSizeChange = (value: string) => {
    const size = parseInt(value);
    setTeamSize(size);

    const newTeamMembers = [...teamMembers];
    if (size > newTeamMembers.length) {
      for (let i = newTeamMembers.length; i < size; i++) {
        newTeamMembers.push({ name: '', email: '', phone: '', role: '', resume: null });
      }
    } else {
      newTeamMembers.splice(size);
    }
    setTeamMembers(newTeamMembers);
    onTeamMembersChange(newTeamMembers);
  };

  const handleTeamMemberChange = (index: number, field: keyof TeamMember, value: string | File) => {
    const newTeamMembers = [...teamMembers];
    newTeamMembers[index] = { ...newTeamMembers[index], [field]: value };
    setTeamMembers(newTeamMembers);
    onTeamMembersChange(newTeamMembers);
  };

  const handleResumeUpload = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleTeamMemberChange(index, 'resume', e.target.files[0]);
    }
  };

  // Base steps
  const baseSteps = eventType.includes('hackathon') ? 4 : 3;
  const totalSteps = isPaidEvent ? baseSteps + 1 : baseSteps;

// Remove the form's onSubmit and handle submission only in review step
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl bg-gradient-to-br from-white to-slate-50 rounded-2xl shadow-xl border-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-500 to-purple-600"></div>
        
        <DialogHeader className="space-y-4 px-6 pt-6 pb-2">
          <DialogTitle className="text-2xl font-bold text-slate-800">
            Register for {eventData.title}
          </DialogTitle>
          <DialogDescription className="text-slate-600">
            Complete the form below to secure your spot at this event.
          </DialogDescription>
          
          <ProgressSteps 
            currentStep={currentStep} 
            totalSteps={totalSteps}
            eventType={eventType}
            isPaidEvent={isPaidEvent}
          />
        </DialogHeader>

        <Separator className="bg-slate-200" />

        <div className="space-y-4 py-4 px-6 max-h-[70vh] overflow-y-auto">
          {/* Step 1: Personal Information */}
          {currentStep === 1 && (
            <PersonalInfoStep 
              registrationData={registrationData}
              onInputChange={onInputChange}
              nextStep={nextStep}
            />
          )}

          {/* Step 2: Event-Specific Information */}
          {currentStep === 2 && (
            <>
              {eventType.includes('hackathon') && (
                <HackathonStep 
                  registrationData={registrationData}
                  onInputChange={onInputChange}
                  teamSize={teamSize}
                  onTeamSizeChange={handleTeamSizeChange}
                  prevStep={prevStep}
                  nextStep={nextStep}
                />
              )}
              
              {(eventType.includes('workshop') || eventType.includes('seminar')) && (
                <WorkshopStep 
                  registrationData={registrationData}
                  onInputChange={onInputChange}
                  prevStep={prevStep}
                  nextStep={nextStep}
                />
              )}
              
              {(eventType.includes('meetup') || eventType.includes('conference')) && (
                <SeminarConferenceStep 
                  registrationData={registrationData}
                  onInputChange={onInputChange}
                  prevStep={prevStep}
                  nextStep={nextStep}
                />
              )}
              
              {eventType === 'general' && (
                <div className="space-y-4">
                  <h3 className="font-medium text-slate-700">Event Information</h3>
                  
                  <div>
                    <Label htmlFor="expectations" className="text-slate-700 mb-2 block text-sm">
                      What do you hope to gain from this event?
                    </Label>
                    <Textarea
                      id="expectations"
                      value={registrationData.expectations}
                      onChange={(e) => onInputChange("expectations", e.target.value)}
                      placeholder="Tell us what you're hoping to get out of this event..."
                      className="bg-white border-slate-300 focus:border-blue-500 rounded-lg"
                      rows={3}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="startDate" className="text-slate-700 mb-2 block text-sm">Start Date</Label>
                      <Input
                        id="startDate"
                        type="date"
                        value={(registrationData as any).startDate || ''}
                        onChange={(e) => onInputChange("startDate", e.target.value)}
                        className="bg-white border-slate-300 focus:border-blue-500 rounded-lg"
                      />
                    </div>

                    <div>
                      <Label htmlFor="endDate" className="text-slate-700 mb-2 block text-sm">End Date</Label>
                      <Input
                        id="endDate"
                        type="date"
                        value={(registrationData as any).endDate || ''}
                        onChange={(e) => onInputChange("endDate", e.target.value)}
                        className="bg-white border-slate-300 focus:border-blue-500 rounded-lg"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="startTime" className="text-slate-700 mb-2 block text-sm">Start Time</Label>
                      <Input
                        id="startTime"
                        type="time"
                        value={(registrationData as any).startTime || ''}
                        onChange={(e) => onInputChange("startTime", e.target.value)}
                        className="bg-white border-slate-300 focus:border-blue-500 rounded-lg"
                      />
                    </div>

                    <div>
                      <Label htmlFor="endTime" className="text-slate-700 mb-2 block text-sm">End Time</Label>
                      <Input
                        id="endTime"
                        type="time"
                        value={(registrationData as any).endTime || ''}
                        onChange={(e) => onInputChange("endTime", e.target.value)}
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
                      Review & Submit
                    </Button>
                  </div>
                </div>
              )}
            </>
          )}
          
          {/* Step 3: Team Details (Hackathon only) */}
          {currentStep === 3 && eventType.includes('hackathon') && (
            <TeamDetailsStep 
              teamMembers={teamMembers}
              onTeamMemberChange={handleTeamMemberChange}
              onResumeUpload={handleResumeUpload}
              prevStep={prevStep}
              nextStep={nextStep}
            />
          )}
          
          {/* Payment Step (only if event is paid) */}
          {isPaidEvent && currentStep === totalSteps - 1 && (
            <PaymentStep
              onContinue={(method) => {
                onInputChange("paymentMethod" as keyof RegistrationData, method)
                nextStep()
              }}
              prevStep={prevStep}
            />
          )}

          {/* Final Step: Review and Submit */}
          {currentStep === totalSteps && (
            <ReviewStep 
              registrationData={registrationData}
              eventType={eventType}
              teamMembers={teamMembers}
              onInputChange={onInputChange}
              prevStep={prevStep}
              isRegistering={isRegistering}
              onRegister={onRegister} // Pass the register function to ReviewStep
            />
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
