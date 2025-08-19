import React, { useState } from "react";

const doctors = [
  {
    id: 1,
    name: "Dr. John Doe",
    specialty: "Cardiology",
    image:
      "https://images.unsplash.com/photo-1573164574392-7978c7b22a72?auto=format&fit=crop&q=80",
    availability: "Online",
  },
  {
    id: 2,
    name: "Dr. Jane Smith",
    specialty: "Neurology",
    image:
      "https://images.unsplash.com/photo-1606813903050-78d90dfd3f3d?auto=format&fit=crop&q=80",
    availability: "Offline",
  },
  {
    id: 3,
    name: "Dr. Emily Johnson",
    specialty: "Orthopedics",
    image:
      "https://images.unsplash.com/photo-1587502536263-3e3966d4aab9?auto=format&fit=crop&q=80",
    availability: "Online",
  },
  {
    id: 4,
    name: "Dr. Michael Lee",
    specialty: "Dermatology",
    image:
      "https://images.unsplash.com/photo-1576765607920-1b22ff04f32e?auto=format&fit=crop&q=80",
    availability: "Online",
  },
  {
    id: 5,
    name: "Dr. Sarah Brown",
    specialty: "Pediatrics",
    image:
      "https://images.unsplash.com/photo-1550831107-1553da8c8464?auto=format&fit=crop&q=80",
    availability: "Offline",
  },
];

const DoctorConsultation = () => {
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  // Placeholder function to simulate chat initiation
  const handleChat = (doctor) => {
    alert(`Initiating chat with ${doctor.name}`);
    // Here, integrate your chat system (WebRTC/Twilio, etc.)
  };

  // Placeholder function to simulate video call initiation
  const handleVideoCall = (doctor) => {
    alert(`Initiating video call with ${doctor.name}`);
    // Here, integrate your video call system (WebRTC/Twilio, etc.)
  };

  return (
    <div className="min-h-screen bg-base-200 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-primary mb-4">
            Doctor Consultation
          </h1>
          <p className="text-lg text-base-content/70">
            Connect with our qualified doctors via chat or video call for
            telemedicine consultations.
          </p>
        </div>

        {/* Doctors List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {doctors.map((doctor) => (
            <div
              key={doctor.id}
              className="card bg-base-100 shadow-xl rounded-2xl overflow-hidden transition-transform hover:scale-105"
            >
              <figure>
                <img
                  src={doctor.image}
                  alt={doctor.name}
                  className="w-full h-48 object-cover"
                />
              </figure>
              <div className="card-body p-6">
                <h2 className="card-title text-xl font-bold text-primary">
                  {doctor.name}
                </h2>
                <p className="text-base-content">{doctor.specialty}</p>
                <p className="text-sm text-base-content/70 mt-1">
                  Status: {doctor.availability}
                </p>
                <div className="mt-4 flex flex-col gap-2">
                  <button
                    onClick={() => handleChat(doctor)}
                    className="btn btn-outline btn-sm"
                  >
                    Chat
                  </button>
                  <button
                    onClick={() => handleVideoCall(doctor)}
                    className="btn btn-primary btn-sm"
                  >
                    Video Call
                  </button>
                  <button className="btn btn-secondary btn-sm">
                    Upload &amp; Share Report
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DoctorConsultation;
