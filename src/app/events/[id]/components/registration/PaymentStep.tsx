"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { CheckCircle } from "lucide-react"
import { cn } from "@/lib/utils"

interface PaymentStepProps {
  selectedPayment?: string
  onContinue: (method: string) => void
  prevStep: () => void
}

export default function PaymentStep({ selectedPayment, onContinue, prevStep }: PaymentStepProps) {
  const [selected, setSelected] = useState<string | null>(selectedPayment || null)

  const paymentOptions = [
    { id: "esewa", label: "eSewa", color: "bg-green-500" },
    { id: "khalti", label: "Khalti", color: "bg-purple-500" },
  ]

  return (
    <div className="space-y-6">
      <h2 className="text-lg font-semibold">Payment Gateway</h2>
      <p className="text-sm text-gray-500">Select your preferred payment option</p>

      <div className="space-y-3">
        {paymentOptions.map((option) => (
          <button
            key={option.id}
            onClick={() => setSelected(option.id)}
            className={cn(
              "w-full flex items-center justify-between p-3 border rounded-lg transition hover:shadow-md",
              selected === option.id ? "border-blue-500 bg-blue-50" : "border-gray-200"
            )}
          >
            <div className="flex items-center gap-3">
              <span className={`w-4 h-4 rounded-full ${option.color}`} />
              <span className="font-medium">{option.label}</span>
            </div>
            {selected === option.id && <CheckCircle className="text-blue-500 w-5 h-5" />}
          </button>
        ))}
      </div>

      <div className="flex justify-between mt-6">
        <Button 
          type="button" 
          variant="outline" 
          onClick={prevStep} 
          className="border-slate-300 text-slate-700 rounded-lg px-6"
        >
          Back
        </Button>
        <Button
          type="button"
          className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-6"
          disabled={!selected}
          onClick={() => selected && onContinue(selected)}
        >
          Continue
        </Button>
      </div>
    </div>
  )
}
