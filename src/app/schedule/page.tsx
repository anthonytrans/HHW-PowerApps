"use client";
import React, { useState } from "react";

const sites = [
  { id: "san-jose", name: "San Jose" },
  { id: "san-martin", name: "San Martin" },
];

const dropoffTypes = [
  { id: "general", label: "General HHW", icon: "🧴" },
  { id: "electronics", label: "Electronics", icon: "💻" },
  { id: "paint", label: "Paint", icon: "🎨" },
];

export default function Page() {
  const [type, setType] = useState("general");
  const [site, setSite] = useState("");
  const [date, setDate] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [showConfirm, setShowConfirm] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowConfirm(true);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="flex flex-col md:flex-row bg-white rounded-2xl shadow-lg overflow-hidden w-full max-w-5xl">
        {/* Left informational content */}
        <div className="md:w-1/2 bg-gray-50 p-8 flex flex-col justify-start">
          <h1 className="text-xl font-bold text-red-700 mb-2">Schedule Appointment</h1>
          <div className="mb-4">
            <p className="font-bold text-gray-700 mb-2">For residents of Palo Alto, you must use the City's Household Hazardous Waste Program. Please visit the City's <a href="https://www.paloalto.gov/Departments/Public-Works/Zero-Waste/What-Goes-Where/Household-Hazardous-Waste" className="text-blue-600 underline" target="_blank" rel="noopener noreferrer">website</a> for program location and operating hours.</p>
            <p className="font-bold text-gray-700 mb-2">For any businesses, please visit our business waste <a href="https://hhw.santaclaracounty.gov/vsqg-business-waste-drop-program" className="text-blue-600 underline" target="_blank" rel="noopener noreferrer">website</a> for more information.</p>
            <p className="text-gray-700 mb-2">Appointments are available for the dates and locations listed below. Select the date and location to show a list of available appointment timeslots. Click the <span className="inline-block border border-gray-400 rounded px-1">▶</span> button to advance to the next month or click the <span className="inline-block border border-gray-400 rounded px-1">◀</span> button to go back to the previous month.</p>
          </div>
          <div className="border rounded-lg p-4 bg-white">
            <div className="font-bold text-lg mb-2">Below are the drop-off locations:</div>
            <div className="text-sm text-gray-600 mb-2">NOTE: The exact address of each site will be provided when the appointment is confirmed.</div>
            <div className="flex flex-row items-start gap-4">
              <div>
                <div className="mb-2">SAN JOSE <button className="text-blue-600 underline ml-2" onClick={() => setSite('San Jose')}>View Map</button></div>
                <div>SAN MARTIN <button className="text-blue-600 underline ml-2" onClick={() => setSite('San Martin')}>View Map</button></div>
              </div>
              <div>
                {site === 'San Jose' && (
                  <img src="/assets/san-jose-map.png" alt="San Jose Map" className="w-40 h-40 object-contain border" />
                )}
                {site === 'San Martin' && (
                  <img src="/assets/san-martin-map.png" alt="San Martin Map" className="w-40 h-40 object-contain border" />
                )}
              </div>
            </div>
          </div>
        </div>
        {/* Right form */}
        <div className="md:w-1/2 p-8 flex flex-col justify-center">
          <h2 className="text-2xl font-bold mb-2">Book a Drop-off Appointment</h2>
          <p className="text-gray-500 mb-6">Select your HHW type, site, and preferred time slot.</p>
          {/* Drop-off type icons */}
          <div className="flex space-x-4 mb-6">
            {dropoffTypes.map((t) => (
              <button
                key={t.id}
                type="button"
                className={`flex flex-col items-center px-4 py-2 rounded-lg border-2 transition-colors duration-200 text-2xl ${type === t.id ? "border-blue-600 bg-blue-100" : "border-gray-200 bg-white"}`}
                onClick={() => setType(t.id)}
                aria-label={t.label}
              >
                <span>{t.icon}</span>
                <span className="text-xs mt-1">{t.label}</span>
              </button>
            ))}
          </div>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="flex space-x-4">
              <div className="w-1/2">
                <label className="block mb-1 font-medium">Your name</label>
                <input
                  type="text"
                  className="w-full border rounded px-3 py-2"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full name"
                  required
                />
              </div>
              <div className="w-1/2">
                <label className="block mb-1 font-medium">Email address</label>
                <input
                  type="email"
                  className="w-full border rounded px-3 py-2"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@email.com"
                  required
                />
              </div>
            </div>
            <div className="flex space-x-4">
              <div className="w-1/2">
                <label className="block mb-1 font-medium">Select Site</label>
                <select
                  className="w-full border rounded px-3 py-2"
                  value={site}
                  onChange={(e) => setSite(e.target.value)}
                  required
                  title="Select drop-off site"
                >
                  <option value="">Choose a site</option>
                  {sites.map((s) => (
                    <option key={s.id} value={s.name}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="w-1/2">
                <label className="block mb-1 font-medium">Schedule date</label>
                <input
                  type="date"
                  className="w-full border rounded px-3 py-2"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                  title="Select date"
                />
              </div>
            </div>
            <div>
              <label className="block mb-1 font-medium">Additional message</label>
              <textarea
                className="w-full border rounded px-3 py-2"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Any special instructions?"
                rows={2}
              />
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold text-lg hover:bg-blue-700 transition-colors"
            >
              Book appointment
            </button>
          </form>
          {/* Confirmation modal */}
          {showConfirm && (
            <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
              <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-sm">
                <h3 className="font-bold text-lg mb-2">Booking Confirmed!</h3>
                <p className="mb-1">Type: {dropoffTypes.find(t => t.id === type)?.label}</p>
                <p className="mb-1">Site: {site}</p>
                <p className="mb-1">Date: {date}</p>
                <p className="mb-3">Name: {name}</p>
                <button
                  className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700"
                  onClick={() => setShowConfirm(false)}
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
