import React, { useState, useEffect } from 'react';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  User, 
  Activity, 
  FileText, 
  Search, 
  ChevronRight, 
  Bell, 
  Menu,
  Thermometer,
  Stethoscope,
  TestTube,
  CheckCircle2,
  AlertCircle,
  Clock3
} from 'lucide-react';

// --- Mock Data ---

const HOSPITALS = [
  { id: 1, name: "City General Hospital", distance: "1.2km", rating: 4.8, specialist: "General, Cardio" },
  { id: 2, name: "Sunrise Medical Center", distance: "3.5km", rating: 4.5, specialist: "Ortho, Physio" },
  { id: 3, name: "Green Valley Clinic", distance: "0.8km", rating: 4.9, specialist: "Pediatrics" },
];

const DOCTORS = [
  { 
    id: 101, 
    name: "Dr. Sarah Johnson", 
    role: "Cardiologist", 
    hospital: "City General Hospital", 
    available: "Today, 10:00 AM",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=200&h=200",
    rating: 4.9,
    experience: "12 yrs"
  },
  { 
    id: 102, 
    name: "Dr. Mark Wilson", 
    role: "General Physician", 
    hospital: "Sunrise Medical Center", 
    available: "Today, 2:30 PM", 
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=200&h=200",
    rating: 4.7,
    experience: "8 yrs"
  },
  { 
    id: 103, 
    name: "Dr. Emily Chen", 
    role: "Pediatrician", 
    hospital: "Green Valley Clinic", 
    available: "Tomorrow, 9:00 AM", 
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=200&h=200",
    rating: 4.8,
    experience: "15 yrs"
  }
];

const MY_APPOINTMENTS = [
  { 
    id: 'apt-001', 
    doctor: "Dr. Sarah Johnson", 
    hospital: "City General Hospital", 
    time: "10:30 AM", 
    date: "Today", 
    status: "active", // active, completed
    queue: {
      yourToken: 15,
      currentToken: 11,
      estimatedTime: "25 mins"
    }
  }
];

const LAB_TESTS = [
  { 
    id: 'test-1', 
    name: "Complete Blood Count (CBC)", 
    status: "pending", // pending, processing, completed
    instructions: "Do not eat or drink anything (except water) for 8 hours before this test.",
    location: "Lab Room 3B, 2nd Floor",
    result: null
  },
  { 
    id: 'test-2', 
    name: "Lipid Profile", 
    status: "completed", 
    instructions: "Fasting required.",
    location: "Lab Room 3B, 2nd Floor",
    result: { 
      value: "Normal", 
      details: "Cholesterol: 180 mg/dL (Normal range)" 
    }
  }
];

// --- Components ---

const Card = ({ children, className = "" }) => (
  <div className={`bg-white rounded-xl shadow-sm border border-slate-100 p-4 ${className}`}>
    {children}
  </div>
);

const Badge = ({ children, color = "blue" }) => {
  const colors = {
    blue: "bg-blue-50 text-blue-600",
    green: "bg-green-50 text-green-600",
    orange: "bg-orange-50 text-orange-600",
    red: "bg-red-50 text-red-600",
  };
  return (
    <span className={`px-2 py-1 rounded-md text-xs font-medium ${colors[color]}`}>
      {children}
    </span>
  );
};

// --- Main App Component ---

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedAppointment, setSelectedAppointment] = useState(MY_APPOINTMENTS[0]);
  const [showResultsModal, setShowResultsModal] = useState(null);

  // Navigation component inside App to use state
  const BottomNav = () => (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-6 py-3 flex justify-between items-center z-50 pb-safe">
      <button onClick={() => setActiveTab('home')} className={`flex flex-col items-center gap-1 ${activeTab === 'home' ? 'text-blue-600' : 'text-slate-400'}`}>
        <div className="relative">
          <Activity size={24} />
          {/* Notification Dot */}
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
        </div>
        <span className="text-xs font-medium">Status</span>
      </button>
      
      <button onClick={() => setActiveTab('booking')} className={`flex flex-col items-center gap-1 ${activeTab === 'booking' ? 'text-blue-600' : 'text-slate-400'}`}>
        <Calendar size={24} />
        <span className="text-xs font-medium">Book</span>
      </button>
      
      <button onClick={() => setActiveTab('labs')} className={`flex flex-col items-center gap-1 ${activeTab === 'labs' ? 'text-blue-600' : 'text-slate-400'}`}>
        <FileText size={24} />
        <span className="text-xs font-medium">Labs</span>
      </button>
      
      <button onClick={() => setActiveTab('profile')} className={`flex flex-col items-center gap-1 ${activeTab === 'profile' ? 'text-blue-600' : 'text-slate-400'}`}>
        <User size={24} />
        <span className="text-xs font-medium">Profile</span>
      </button>
    </div>
  );

  // --- Views ---

  const HomeView = () => {
    const queue = selectedAppointment.queue;
    const peopleAhead = queue.yourToken - queue.currentToken;

    return (
      <div className="pb-24 space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Hello, Alex</h1>
            <p className="text-slate-500">Your health dashboard</p>
          </div>
          <button className="p-2 bg-slate-100 rounded-full relative">
            <Bell size={20} className="text-slate-600" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
        </div>

        {/* Main Feature: Live Queue Status */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white shadow-lg shadow-blue-200">
          <div className="absolute top-0 right-0 opacity-10">
            <Clock size={150} />
          </div>
          
          <div className="p-6 relative z-10">
            <div className="flex justify-between items-start mb-6">
              <div>
                <p className="text-blue-100 font-medium mb-1">Current Appointment</p>
                <h3 className="text-xl font-bold">{selectedAppointment.doctor}</h3>
                <p className="text-sm text-blue-200">{selectedAppointment.hospital}</p>
              </div>
              <Badge color="blue" className="bg-white/20 text-white backdrop-blur-sm">
                Live Update
              </Badge>
            </div>

            <div className="grid grid-cols-3 gap-4 text-center bg-white/10 rounded-xl p-4 backdrop-blur-sm">
              <div>
                <p className="text-xs text-blue-200 uppercase tracking-wider mb-1">Your Token</p>
                <p className="text-2xl font-bold">{queue.yourToken}</p>
              </div>
              <div className="border-x border-white/20">
                <p className="text-xs text-blue-200 uppercase tracking-wider mb-1">Current</p>
                <p className="text-2xl font-bold">{queue.currentToken}</p>
              </div>
              <div>
                <p className="text-xs text-blue-200 uppercase tracking-wider mb-1">Est. Wait</p>
                <p className="text-2xl font-bold text-yellow-300">{queue.estimatedTime}</p>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-3 text-sm text-blue-100 bg-black/20 p-3 rounded-lg">
              <User size={18} />
              <span>There are <strong>{peopleAhead} people</strong> ahead of you.</span>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4">
          <button onClick={() => setActiveTab('labs')} className="p-4 bg-emerald-50 rounded-xl flex flex-col items-center justify-center gap-2 text-emerald-800 hover:bg-emerald-100 transition-colors">
            <div className="w-10 h-10 bg-emerald-200 rounded-full flex items-center justify-center text-emerald-700">
              <FileText size={20} />
            </div>
            <span className="font-semibold">My Reports</span>
          </button>
          <button onClick={() => setActiveTab('booking')} className="p-4 bg-purple-50 rounded-xl flex flex-col items-center justify-center gap-2 text-purple-800 hover:bg-purple-100 transition-colors">
            <div className="w-10 h-10 bg-purple-200 rounded-full flex items-center justify-center text-purple-700">
              <Stethoscope size={20} />
            </div>
            <span className="font-semibold">Find Doctor</span>
          </button>
        </div>

        {/* Upcoming section */}
        <div>
          <h3 className="font-bold text-lg text-slate-800 mb-3">Recent Activity</h3>
          <Card className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-gray-500">
              <TestTube size={24} />
            </div>
            <div className="flex-1">
              <h4 className="font-semibold text-slate-900">Lipid Profile Test</h4>
              <p className="text-sm text-slate-500">Results are ready</p>
            </div>
            <ChevronRight size={20} className="text-slate-400" />
          </Card>
        </div>
      </div>
    );
  };

  const LabView = () => (
    <div className="pb-24 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900">Lab Tests</h1>
        <button className="text-blue-600 text-sm font-medium">History</button>
      </div>

      {/* Feature 2: Guidance on what to do */}
      <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex items-start gap-3">
        <AlertCircle className="text-blue-600 shrink-0 mt-0.5" size={20} />
        <div>
          <h3 className="font-bold text-blue-900 text-sm">Doctor's Prescription</h3>
          <p className="text-sm text-blue-700 mt-1">
            Dr. Sarah prescribed these tests. Please visit the lab on the 2nd floor.
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {LAB_TESTS.map((test) => (
          <Card key={test.id} className="overflow-hidden p-0">
            <div className="p-4 border-b border-slate-50">
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${test.status === 'completed' ? 'bg-green-500' : 'bg-orange-500'}`}></div>
                  <span className="font-semibold text-slate-700">{test.name}</span>
                </div>
                {test.status === 'completed' ? (
                  <Badge color="green">Ready</Badge>
                ) : (
                  <Badge color="orange">Pending</Badge>
                )}
              </div>
              <p className="text-xs text-slate-400">ID: {test.id} • {test.location}</p>
            </div>

            {test.status === 'pending' ? (
              <div className="p-4 bg-slate-50">
                <p className="text-xs font-bold text-slate-500 uppercase mb-2">Preparation Instructions</p>
                <div className="flex items-start gap-2 text-sm text-slate-700">
                  <AlertCircle size={16} className="text-slate-400 shrink-0 mt-0.5" />
                  {test.instructions}
                </div>
              </div>
            ) : (
              // Feature 3: Show results
              <div className="p-4 bg-green-50/50">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm font-medium text-slate-900">Result: {test.result.value}</p>
                    <p className="text-xs text-slate-500">{test.result.details}</p>
                  </div>
                  <button 
                    onClick={() => setShowResultsModal(test)}
                    className="px-4 py-2 bg-white border border-slate-200 text-slate-700 text-sm font-medium rounded-lg hover:bg-slate-50"
                  >
                    View PDF
                  </button>
                </div>
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  );

  const BookingView = () => (
    <div className="pb-24 space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Book Appointment</h1>
      
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-3 text-slate-400" size={20} />
        <input 
          type="text" 
          placeholder="Search doctor, hospital, or specialty" 
          className="w-full bg-slate-100 rounded-xl py-3 pl-10 pr-4 outline-none focus:ring-2 focus:ring-blue-500 transition-all"
        />
      </div>

      {/* Doctor List */}
      <div className="space-y-4">
        <div className="flex justify-between items-end">
          <h3 className="font-bold text-lg text-slate-800">Top Doctors Nearby</h3>
          <span className="text-sm text-blue-600 font-medium">See All</span>
        </div>

        {DOCTORS.map(doctor => (
          <Card key={doctor.id} className="active:scale-98 transition-transform cursor-pointer">
            <div className="flex gap-4">
              {/* Doctor Image */}
              <div className="relative shrink-0">
                <img 
                  src={doctor.image} 
                  alt={doctor.name}
                  className="w-20 h-20 rounded-xl object-cover shadow-sm"
                />
                <div className="absolute -bottom-2 -right-2 bg-white px-1.5 py-0.5 rounded-md shadow-sm flex items-center gap-0.5 text-xs font-bold text-slate-700">
                  <span className="text-yellow-400">★</span>
                  {doctor.rating}
                </div>
              </div>

              {/* Doctor Details */}
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-bold text-slate-900 truncate">{doctor.name}</h4>
                    <p className="text-blue-600 text-sm font-medium">{doctor.role}</p>
                  </div>
                  <Badge color="green" className="shrink-0">Avail</Badge>
                </div>
                
                <div className="mt-2 flex items-center gap-3 text-xs text-slate-500">
                  <div className="flex items-center gap-1">
                    <Stethoscope size={12} />
                    <span>{doctor.experience}</span>
                  </div>
                  <div className="flex items-center gap-1 truncate">
                    <MapPin size={12} />
                    <span className="truncate">{doctor.hospital}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
               <div className="text-xs font-medium text-slate-500">
                  Next Slot: <span className="text-slate-900">{doctor.available}</span>
               </div>
               <button className="bg-blue-600 text-white px-4 py-1.5 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors">
                 Book Now
               </button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <div className="max-w-md mx-auto min-h-screen bg-white shadow-2xl overflow-hidden relative">
        
        {/* Main Scrollable Content */}
        <main className="h-full overflow-y-auto p-6">
          {activeTab === 'home' && <HomeView />}
          {activeTab === 'booking' && <BookingView />}
          {activeTab === 'labs' && <LabView />}
          {activeTab === 'profile' && (
            <div className="flex flex-col items-center justify-center h-[60vh] text-slate-400">
              <User size={48} className="mb-4 opacity-20" />
              <p>Profile Profile Placeholder</p>
            </div>
          )}
        </main>

        <BottomNav />

        {/* Simple Result Modal Overlay */}
        {showResultsModal && (
          <div className="absolute inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-end sm:items-center justify-center p-4">
            <div className="bg-white w-full rounded-2xl p-6 animate-in slide-in-from-bottom-10">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-lg">Test Report</h3>
                <button onClick={() => setShowResultsModal(null)} className="p-2 bg-slate-100 rounded-full">
                  <ChevronRight className="rotate-90" size={20} />
                </button>
              </div>
              
              <div className="text-center py-8 border-2 border-dashed border-slate-200 rounded-xl bg-slate-50 mb-4">
                <FileText size={48} className="mx-auto text-slate-300 mb-2" />
                <p className="text-slate-500 font-medium">PDF Preview</p>
              </div>
              
              <div className="space-y-2 mb-6">
                 <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Test Name</span>
                    <span className="font-medium">{showResultsModal.name}</span>
                 </div>
                 <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Value</span>
                    <span className="font-medium text-green-600">{showResultsModal.result?.value}</span>
                 </div>
              </div>

              <button 
                className="w-full py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors"
                onClick={() => setShowResultsModal(null)}
              >
                Download PDF
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
