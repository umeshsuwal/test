import { useState, useEffect, useRef } from "react";

export interface EventFormData {
  id?: number;
  title: string;
  date: string;
  time: string;
  location: string;
  image: string;
  description: string;
  category: string;
  requirements: string;
  whatToExpect: string;
  prizes: string;
  organizer: string;
}

interface EventFormProps {
  onSubmit: (eventData: EventFormData) => void;
  initialData?: EventFormData;
  isLoading?: boolean;
}

const categories = [
  "Hackathon",
  "Workshop",
  "Seminar",
  "Meetup",
  "Conference",
  "Webinar",
];

const hours = Array.from({ length: 12 }, (_, i) => i + 1);
const minutes = Array.from({ length: 12 }, (_, i) => i * 5).map(min => min.toString().padStart(2, '0'));

export default function EventForm({ onSubmit, initialData, isLoading = false }: EventFormProps) {
  const [formData, setFormData] = useState<EventFormData>(
    initialData || {
      title: "",
      date: "",
      time: "",
      location: "",
      image: "",
      description: "",
      category: "",
      requirements: "",
      whatToExpect: "",
      prizes: "",
      organizer: "",
    }
  );

  const [timeHour, setTimeHour] = useState("12");
  const [timeMinute, setTimeMinute] = useState("00");
  const [timePeriod, setTimePeriod] = useState("AM");
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [errors, setErrors] = useState<Partial<EventFormData>>({});
  const timePickerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialData?.time) {
      const [time, period] = initialData.time.split(' ');
      const [hour, minute] = time.split(':');
      setTimeHour(hour);
      setTimeMinute(minute);
      setTimePeriod(period);
    }
  }, [initialData]);

  // Clear prizes when category changes from Hackathon
  useEffect(() => {
    if (formData.category !== "Hackathon" && formData.prizes) {
      setFormData(prev => ({ ...prev, prizes: "" }));
      // Also clear any prizes error if present
      if (errors.prizes) {
        setErrors(prev => ({ ...prev, prizes: "" }));
      }
    }
  }, [formData.category, errors.prizes]);

  // Close time picker when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (timePickerRef.current && !timePickerRef.current.contains(event.target as Node)) {
        setShowTimePicker(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (errors[name as keyof EventFormData]) {
      setErrors(prev => ({
        ...prev,
        [name]: ""
      }));
    }
  };

  const handleTimePartChange = (hour: string, minute: string, period: string) => {
    setTimeHour(hour);
    setTimeMinute(minute);
    setTimePeriod(period);
    
    // Update the form data but don't close the picker
    const time = `${hour}:${minute} ${period}`;
    setFormData(prev => ({ ...prev, time }));
  };

  const handleTimeConfirm = () => {
    setShowTimePicker(false);
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<EventFormData> = {};
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (!formData.title.trim()) newErrors.title = "Title is required";
    if (!formData.date) newErrors.date = "Date is required";
    if (!formData.time) newErrors.time = "Time is required";
    if (!formData.location.trim()) newErrors.location = "Location is required";
    if (!formData.description.trim()) newErrors.description = "Description is required";
    if (!formData.category) newErrors.category = "Category is required";
    if (!formData.requirements.trim()) newErrors.requirements = "Requirements are required";
    if (!formData.whatToExpect.trim()) newErrors.whatToExpect = "What to expect is required";
    // Only require prizes for Hackathon events
    if (formData.category === "Hackathon" && !formData.prizes.trim()) {
      newErrors.prizes = "Prizes information is required for hackathons";
    }
    if (!formData.organizer.trim()) newErrors.organizer = "Organizer information is required";
    
    if (formData.date && new Date(formData.date) < today) {
      newErrors.date = "Date must be today or later";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  // Get today's date in YYYY-MM-DD format for the min attribute
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="max-w-3xl mx-auto p-4">
      <h1 className="text-3xl font-bold mb-2 text-gray-800">{initialData ? 'Edit Event' : 'Create New Event'}</h1>
      <p className="text-gray-600 mb-6">Fill out the form below to {initialData ? 'update' : 'create'} your event</p>
      
      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6">
        <div className="grid gap-6 mb-6 md:grid-cols-2">
          <div className="md:col-span-2">
            <label htmlFor="title" className="block mb-2 text-sm font-medium text-gray-900">
              Event Title *
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className={`bg-gray-50 border ${errors.title ? 'border-red-500' : 'border-gray-300'} text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5`}
              placeholder="e.g. Hackathon Kathmandu"
            />
            {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title}</p>}
          </div>
          
          <div>
            <label htmlFor="date" className="block mb-2 text-sm font-medium text-gray-900">
              Date *
            </label>
            <input
              type="date"
              id="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              min={today}
              className={`bg-gray-50 border ${errors.date ? 'border-red-500' : 'border-gray-300'} text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5`}
            />
            {errors.date && <p className="mt-1 text-sm text-red-600">{errors.date}</p>}
          </div>
          
          <div className="relative">
            <label htmlFor="time" className="block mb-2 text-sm font-medium text-gray-900">
              Time *
            </label>
            <div 
              onClick={() => setShowTimePicker(!showTimePicker)}
              className="flex items-center bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 cursor-pointer"
            >
              <svg className="w-5 h-5 mr-2 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {formData.time || "Select time"}
            </div>
            
            {showTimePicker && (
              <div ref={timePickerRef} className="absolute z-10 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg p-4 w-full">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-medium text-gray-900">Select Time</h3>
                  <button 
                    type="button"
                    onClick={() => setShowTimePicker(false)}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    ✕
                  </button>
                </div>
                
                <div className="grid grid-cols-3 gap-2 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Hour</label>
                    <div className="h-40 overflow-y-auto border rounded-md">
                      {hours.map(hour => (
                        <div 
                          key={hour}
                          onClick={() => handleTimePartChange(hour.toString(), timeMinute, timePeriod)}
                          className={`p-2 text-center cursor-pointer hover:bg-blue-50 ${timeHour === hour.toString() ? 'bg-blue-100 font-medium' : ''}`}
                        >
                          {hour}
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Minute</label>
                    <div className="h-40 overflow-y-auto border rounded-md">
                      {minutes.map(minute => (
                        <div 
                          key={minute}
                          onClick={() => handleTimePartChange(timeHour, minute, timePeriod)}
                          className={`p-2 text-center cursor-pointer hover:bg-blue-50 ${timeMinute === minute ? 'bg-blue-100 font-medium' : ''}`}
                        >
                          {minute}
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">AM/PM</label>
                    <div className="h-40 overflow-y-auto border rounded-md">
                      {["AM", "PM"].map(period => (
                        <div 
                          key={period}
                          onClick={() => handleTimePartChange(timeHour, timeMinute, period)}
                          className={`p-2 text-center cursor-pointer hover:bg-blue-50 ${timePeriod === period ? 'bg-blue-100 font-medium' : ''}`}
                        >
                          {period}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="flex justify-between items-center">
                  <div className="text-lg font-medium">
                    Selected: {timeHour}:{timeMinute} {timePeriod}
                  </div>
                  <button
                    type="button"
                    onClick={handleTimeConfirm}
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                  >
                    Done
                  </button>
                </div>
              </div>
            )}
            {errors.time && <p className="mt-1 text-sm text-red-600">{errors.time}</p>}
          </div>
          
          <div className="md:col-span-2">
            <label htmlFor="location" className="block mb-2 text-sm font-medium text-gray-900">
              Location *
            </label>
            <input
              type="text"
              id="location"
              name="location"
              value={formData.location}
              onChange={handleChange}
              className={`bg-gray-50 border ${errors.location ? 'border-red-500' : 'border-gray-300'} text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5`}
              placeholder="e.g. Pulchowk, Kathmandu"
            />
            {errors.location && <p className="mt-1 text-sm text-red-600">{errors.location}</p>}
          </div>
          
          <div className="md:col-span-2">
            <label htmlFor="category" className="block mb-2 text-sm font-medium text-gray-900">
              Category *
            </label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              className={`bg-gray-50 border ${errors.category ? 'border-red-500' : 'border-gray-300'} text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5`}
            >
              <option value="">Select a category</option>
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
            {errors.category && <p className="mt-1 text-sm text-red-600">{errors.category}</p>}
          </div>
          
          <div className="md:col-span-2">
            <label htmlFor="image" className="block mb-2 text-sm font-medium text-gray-900">
              Image URL
            </label>
            <input
              type="url"
              id="image"
              name="image"
              value={formData.image}
              onChange={handleChange}
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
              placeholder="https://example.com/image.png"
            />
          </div>
          
          <div className="md:col-span-2">
            <label htmlFor="description" className="block mb-2 text-sm font-medium text-gray-900">
              Description *
            </label>
            <textarea
              id="description"
              name="description"
              rows={4}
              value={formData.description}
              onChange={handleChange}
              className={`bg-gray-50 border ${errors.description ? 'border-red-500' : 'border-gray-300'} text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5`}
              placeholder="Describe your event in detail..."
            ></textarea>
            {errors.description && <p className="mt-1 text-sm text-red-600">{errors.description}</p>}
          </div>

          <div className="md:col-span-2">
            <label htmlFor="requirements" className="block mb-2 text-sm font-medium text-gray-900">
              Requirements *
            </label>
            <textarea
              id="requirements"
              name="requirements"
              rows={3}
              value={formData.requirements}
              onChange={handleChange}
              className={`bg-gray-50 border ${errors.requirements ? 'border-red-500' : 'border-gray-300'} text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5`}
              placeholder="What are the requirements to participate? (e.g., skills, equipment)"
            ></textarea>
            {errors.requirements && <p className="mt-1 text-sm text-red-600">{errors.requirements}</p>}
          </div>

          <div className="md:col-span-2">
            <label htmlFor="whatToExpect" className="block mb-2 text-sm font-medium text-gray-900">
              What to Expect *
            </label>
            <textarea
              id="whatToExpect"
              name="whatToExpect"
              rows={3}
              value={formData.whatToExpect}
              onChange={handleChange}
              className={`bg-gray-50 border ${errors.whatToExpect ? 'border-red-500' : 'border-gray-300'} text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5`}
              placeholder="What can participants expect from this event?"
            ></textarea>
            {errors.whatToExpect && <p className="mt-1 text-sm text-red-600">{errors.whatToExpect}</p>}
          </div>

          {/* Conditionally render prizes field only for Hackathon */}
          {formData.category === "Hackathon" && (
            <div className="md:col-span-2">
              <label htmlFor="prizes" className="block mb-2 text-sm font-medium text-gray-900">
                Prizes *
              </label>
              <input
                type="text"
                id="prizes"
                name="prizes"
                value={formData.prizes}
                onChange={handleChange}
                className={`bg-gray-50 border ${errors.prizes ? 'border-red-500' : 'border-gray-300'} text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5`}
                placeholder="What prizes or rewards are available for participants?"
              />
              {errors.prizes && <p className="mt-1 text-sm text-red-600">{errors.prizes}</p>}
            </div>
          )}

          <div className="md:col-span-2">
            <label htmlFor="organizer" className="block mb-2 text-sm font-medium text-gray-900">
              Organizer *
            </label>
            <input
              type="text"
              id="organizer"
              name="organizer"
              value={formData.organizer}
              onChange={handleChange}
              className={`bg-gray-50 border ${errors.organizer ? 'border-red-500' : 'border-gray-300'} text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5`}
              placeholder="Who is organizing this event?"
            />
            {errors.organizer && <p className="mt-1 text-sm text-red-600">{errors.organizer}</p>}
          </div>
        </div>
        
        <button
          type="submit"
          disabled={isLoading}
          className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? 'Processing...' : (initialData ? 'Update Event' : 'Create Event')}
        </button>
      </form>
    </div>
  );
}