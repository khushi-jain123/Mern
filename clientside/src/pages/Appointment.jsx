
import React, { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import RelatedDoctors from "../components/RelatedDoctors";
import ModernHeader from '../components/ui/Header';
import Button from '../components/ui/Button';
import Icon from '../components/AppIcon';
import { toast } from "react-toastify";
import axios from "axios";
import { initializeTherapyNotifications } from '../services/therapyNotificationService';

const Appointment = () => {
  const { docId } = useParams();
  const { doctors, backendUrl, token, getDoctorsData, userData, setUserData, setToken } =
    useContext(AppContext);
  const daysOfWeek = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

  const navigate = useNavigate();
  
  const handleLogout = () => {
    localStorage.removeItem('token');
    setUserData(false);
    setToken('');
    navigate('/');
  };

  const [docInfo, setDocInfo] = useState(null);
  const [docSlots, setDocSlots] = useState([]);
  const [slotIndex, setSlotIndex] = useState(0);
  const [slotTime, setSlotTime] = useState("");

  const fetchDocInfo = async () => {
    const doc = doctors.find((doc) => doc._id === docId);
    setDocInfo(doc);
  };

  const getAvailableSlots = async () => {
    setDocSlots([]);
    let today = new Date();

    for (let i = 0; i < 7; i++) {
      let currentDate = new Date(today);
      currentDate.setDate(today.getDate() + i);

      let endTime = new Date();
      endTime.setDate(today.getDate() + i);
      endTime.setHours(21, 0, 0, 0);

      if (today.getDate() === currentDate.getDate()) {
        currentDate.setHours(currentDate.getHours() > 10 ? currentDate.getHours() + 1 : 10);
        currentDate.setMinutes(currentDate.getMinutes() > 30 ? 30 : 0);
      } else {
        currentDate.setHours(10);
        currentDate.setMinutes(0);
      }

      let timeSlots = [];
      while (currentDate < endTime) {
        let formattedTime = currentDate.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
        let day = currentDate.getDate();
        let month = currentDate.getMonth() + 1;
        let year = currentDate.getFullYear();
        const slotDate = day + "_" + month + "_" + year;

        const isSlotAvailable = docInfo?.slots_booked?.[slotDate]?.includes(formattedTime) ? false : true;

        if (isSlotAvailable) {
          timeSlots.push({
            datetime: new Date(currentDate),
            time: formattedTime,
          });
        }
        currentDate.setMinutes(currentDate.getMinutes() + 30);
      }
      setDocSlots((prev) => [...prev, timeSlots]);
    }
  };

  const bookAppointment = async () => {
    if (!token) {
      toast.warn("Login to book appointment");
      return navigate("/login");
    }

    try {
      const date = docSlots[slotIndex][0].datetime;
      const slotDate = `${date.getDate()}_${date.getMonth() + 1}_${date.getFullYear()}`;

      const { data } = await axios.post(
        backendUrl + "/api/user/book-appointment",
        { docId, slotDate, slotTime },
        { headers: { token } }
      );
      
      if (data.success) {
        toast.success(data.message);
        
        
        try {
          const patientApiKey = '8501ef93-4fb1-427e-b8f8-4c34686a53a6';
          const doctorApiKey = '77c9f68f-35c2-4a19-ae00-9e87cc827679';
          const notificationService = initializeTherapyNotifications(patientApiKey, doctorApiKey);
          
          const appointmentData = {
            userData: userData,
            docData: docInfo, 
            slotDate,
            slotTime,
            amount: docInfo.fees
          };
          
          notificationService.sendBookingNotifications(appointmentData);
        } catch (err) {
          console.error('Notification Service Error:', err);
        }
        
        getDoctorsData();
        navigate("/my-appointments");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => { fetchDocInfo(); }, [doctors, docId]);
  useEffect(() => { if (docInfo) getAvailableSlots(); }, [docInfo]);

  return (
    <div className="min-h-screen bg-background">
      <ModernHeader
        userRole="patient"
        isAuthenticated={!!token}
        userName={userData?.name || "User"} 
        onLogout={handleLogout}
      />
      
      <main className="pt-16">
        {docInfo && (
          <div className="max-w-7xl mx-auto px-4 lg:px-8 py-8">
            {/* Doctor Profile Card */}
            <div className="bg-card rounded-2xl shadow-breathing overflow-hidden mb-8 border border-border">
              <div className="flex flex-col lg:flex-row">
                <div className="lg:w-1/3 p-6">
                  <img className="w-full h-80 object-cover rounded-xl" src={docInfo.image} alt={docInfo.name} />
                </div>
                <div className="lg:w-2/3 p-8">
                  <h1 className="text-3xl font-bold mb-2">{docInfo.name}</h1>
                  <p className="text-text-secondary mb-4">{docInfo.degree} - {docInfo.speciality}</p>
                  <p className="text-text-secondary leading-relaxed mb-6">{docInfo.about}</p>
                  <div className="p-4 bg-primary/5 rounded-lg">
                    <span className="font-bold text-xl">Rs. {docInfo.fees}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Slots Selection */}
            <div className="bg-card rounded-2xl p-8 border border-border shadow-sm">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2"><Icon name="Calendar" /> Available Slots</h2>
              
              <div className="flex gap-3 overflow-x-auto pb-4 mb-8">
                {docSlots.map((item, index) => (
                  <button
                    key={index}
                    onClick={() => setSlotIndex(index)}
                    className={`flex-shrink-0 p-4 min-w-[80px] rounded-xl border-2 transition-all ${slotIndex === index ? 'border-primary bg-primary text-white' : 'border-border'}`}
                  >
                    <p className="text-xs uppercase">{item[0] && daysOfWeek[item[0].datetime.getDay()]}</p>
                    <p className="text-lg font-bold">{item[0] && item[0].datetime.getDate()}</p>
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-2 md:grid-cols-6 gap-3 mb-8">
                {docSlots[slotIndex]?.map((item, index) => (
                  <button
                    key={index}
                    onClick={() => setSlotTime(item.time)}
                    className={`py-3 rounded-lg border-2 transition-all ${slotTime === item.time ? 'border-primary bg-primary/10' : 'border-border'}`}
                  >
                    {item.time}
                  </button>
                ))}
              </div>

              <Button onClick={bookAppointment} disabled={!slotTime} className="w-full lg:w-auto px-12">
                Book Consultation
              </Button>
            </div>

            <div className="mt-12">
              <h2 className="text-2xl font-bold mb-6">Related Specialists</h2>
              <RelatedDoctors docId={docId} speciality={docInfo.speciality} />
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

// CRITICAL FIX: Ensure the export is at the very bottom
export default Appointment;