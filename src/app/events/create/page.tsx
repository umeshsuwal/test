"use client";

import { useState } from "react";
import { Navbar } from "@/components/NavBar";
import EventForm, { EventFormData } from "@/components/EventForm";

export default function CreateEventPage() {
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (formData: EventFormData) => {
    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Here you would typically send the data to your backend
      console.log("Event created:", formData);

      const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");

const raw = JSON.stringify({
  "title": formData.title,
  "time": formData.time, 
  "location": formData.location,
  "category": formData.category,
  "description": formData.description
});


const requestOptions = {
  method: "POST",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("http://localhost:3001/api/events?limit=10", requestOptions)
  .then((response) => response.text())
  .then((result) => console.log(result))
  .catch((error) => console.error(error));
      
      // Show success message
      alert("Event created successfully!");
      
      // You could redirect to the events page or reset the form
      // router.push('/events');
    } catch (error) {
      console.error("Error creating event:", error);
      alert("There was an error creating your event. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background p-6">
        <EventForm onSubmit={handleSubmit} isLoading={isLoading} />
      </main>
    </>
  );
}