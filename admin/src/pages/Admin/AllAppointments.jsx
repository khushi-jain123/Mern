// import React, { useContext, useEffect } from "react";
// import { AdminContext } from "../../context/AdminContext";
// import { AppContext } from "../../context/AppContext";
// import { assets } from "../../assets/assets";

// const AllAppointments = () => {
//   const { aToken, appointments, getAllAppointments, cancelAppointment } =
//     useContext(AdminContext);
//   const { calculateAge, slotDateFormat, currency } = useContext(AppContext);

//   useEffect(() => {
//     if (aToken) {
//       getAllAppointments();
//     }
//   }, [aToken]);

//   return (
//     <div className="w-full max-w-6xl m-5">
//       <p className="mb-3 text-lg font-medium">All Consultations</p>
//       <div className="bg-white border rounded text-sm max-h-[80vh] min-h-[60vh] overflow-y-scroll">
//         <div className="hidden sm:grid grid-cols-[0.5fr_3fr_1fr_3fr_3fr_1fr_1fr] grid-flow-col py-3 px-6 border-b">
//           <p>#</p>
//           <p>Patient</p>
//           <p>Age</p>
//           <p>Date & Time</p>
//           <p>Practitioner</p>
//           <p>Fees</p>
//           <p>Actions</p>
//         </div>

//         {appointments.map((item, index) => (
//           <div
//             className="flex flex-wrap justify-between max-sm:gap-2 sm:grid sm:grid-cols-[0.5fr_3fr_1fr_3fr_3fr_1fr_1fr] items-center text-gray-500 py-3 px-6 border-b hover:bg-gray-50"
//             key={index}
//           >
//             <p className="max-sm:hidden">{index + 1}</p>
//             <div className="flex items-center gap-2">
//               <img
//                 className="w-8 rounded-full"
//                 src={item.userData.image}
//                 alt=""
//               />{" "}
//               <p>{item.userData.name}</p>
//             </div>
//             <p className="max-sm:hidden">{calculateAge(item.userData.dob)}</p>
//             <p>
//               {slotDateFormat(item.slotDate)}, {item.slotTime}
//             </p>
//             <div className="flex items-center gap-2">
//               <img
//                 className="w-8 rounded-full bg-gray-200"
//                 src={item.docData.image}
//                 alt=""
//               />{" "}
//               <p>{item.docData.name}</p>
//             </div>
//             <p>
//               {currency}
//               {item.amount}
//             </p>
//             {item.cancelled ? (
//               <p className="text-red-400 text-xs font-medium">Cancelled</p>
//             ) : item.isCompleted ? (
//               <p className="text-green-500 text-xs font-medium">Completed</p>
//             ) : (
//               <img
//                 onClick={() => cancelAppointment(item._id)}
//                 className="w-10 cursor-pointer"
//                 src={assets.cancel_icon}
//                 alt=""
//               />
//             )}
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default AllAppointments;



import React, { useContext, useEffect } from "react";
import { AdminContext } from "../../context/AdminContext";
import { AppContext } from "../../context/AppContext";
import { assets } from "../../assets/assets";

const AllAppointments = () => {
  const { aToken, appointments, getAllAppointments, cancelAppointment } =
    useContext(AdminContext);
  const { calculateAge, slotDateFormat, currency } = useContext(AppContext);

  useEffect(() => {
    if (aToken) {
      getAllAppointments();
    }
  }, [aToken]);

  return (
    <div className="w-full min-h-screen bg-[#F8FAF8] p-6 lg:p-10 relative overflow-hidden selection:bg-emerald-100">
      
      {/* --- DYNAMIC BACKGROUND ELEMENTS --- */}
      <div className="absolute top-[-10%] left-[-10%] w-[40rem] h-[40rem] bg-emerald-100/40 rounded-full blur-[120px] -z-0 animate-pulse"></div>
      <div className="absolute bottom-[-5%] right-[-5%] w-[30rem] h-[30rem] bg-emerald-50 rounded-full blur-[100px] -z-0"></div>
      <div className="absolute top-1/4 right-1/4 w-2 h-2 bg-emerald-400 rounded-full animate-ping opacity-20"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* --- HEADER: EDITORIAL STYLE --- */}
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-white border border-emerald-100 shadow-sm">
               <span className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-800/40 italic">System Registry</span>
            </div>
            <h1 className="text-5xl lg:text-6xl font-serif font-medium text-gray-900 leading-none">
              Sacred <span className="italic font-light text-emerald-600">Schedules</span>
            </h1>
            <p className="text-gray-400 font-light italic max-w-sm">Overseeing the restoration journeys of our community.</p>
          </div>
          
          <div className="bg-white/60 backdrop-blur-md border border-white p-6 rounded-[2rem] shadow-xl shadow-emerald-900/5 text-center min-w-[160px]">
             <p className="text-[10px] font-black uppercase tracking-widest text-emerald-800/40 mb-1">Active Records</p>
             <p className="text-4xl font-serif text-emerald-950 leading-none">{appointments.length}</p>
          </div>
        </div>

        {/* --- APPOINTMENT FEED (DYNAMC LIST) --- */}
        <div className="space-y-6 max-h-[75vh] overflow-y-auto no-scrollbar pr-2">
          {appointments.length > 0 ? (
            appointments.map((item, index) => (
              <div
                key={index}
                className="group relative bg-white/70 backdrop-blur-xl border border-white rounded-[2.5rem] p-6 lg:p-8 transition-all duration-700 hover:shadow-[0_40px_80px_-30px_rgba(0,0,0,0.08)] hover:-translate-y-2 flex flex-col lg:flex-row items-center gap-8 lg:gap-12"
              >
                {/* Index & Pulse */}
                <div className="hidden lg:flex flex-col items-center opacity-20 group-hover:opacity-100 transition-opacity">
                   <span className="text-xs font-bold text-emerald-800">#{index + 1}</span>
                   <div className="w-px h-12 bg-gradient-to-b from-emerald-200 to-transparent mt-2"></div>
                </div>

                {/* Patient Profile Spotlight */}
                <div className="flex items-center gap-6 lg:w-1/4">
                  <div className="relative">
                    <img 
                      className="w-16 h-16 rounded-[1.5rem] object-cover shadow-2xl border-2 border-white group-hover:rotate-6 transition-transform duration-500" 
                      src={item.userData.image} 
                      alt="" 
                    />
                    <div className="absolute -top-2 -right-2 bg-white w-6 h-6 rounded-full flex items-center justify-center text-[10px] shadow-md border border-emerald-50">🌱</div>
                  </div>
                  <div>
                    <h3 className="text-xl font-serif text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors">{item.userData.name}</h3>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest italic">{calculateAge(item.userData.dob)} Years • Patient</p>
                  </div>
                </div>

                {/* Schedule Info Card */}
                <div className="lg:w-1/4 bg-emerald-50/50 rounded-3xl p-5 border border-emerald-50/50 text-center lg:text-left transition-colors group-hover:bg-white">
                   <p className="text-[10px] font-black uppercase tracking-widest text-emerald-800/30 mb-2 italic">Scheduled Slot</p>
                   <p className="text-sm font-serif text-emerald-950">{slotDateFormat(item.slotDate)}</p>
                   <p className="text-xs font-bold text-emerald-600 uppercase tracking-tighter mt-1">{item.slotTime}</p>
                </div>

                {/* Practitioner Duo */}
                <div className="lg:w-1/5 flex items-center justify-center lg:justify-start gap-4">
                   <img className="w-10 h-10 rounded-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all border border-white" src={item.docData.image} alt="" />
                   <div className="text-left">
                      <p className="text-xs font-bold text-gray-700 leading-none mb-1">{item.docData.name}</p>
                      <p className="text-[9px] text-gray-400 uppercase tracking-widest">Master Practitioner</p>
                   </div>
                </div>

                {/* Financials & Status */}
                <div className="lg:w-1/4 flex flex-row lg:flex-col items-center lg:items-end justify-between lg:justify-center gap-4 ml-auto">
                   <div className="text-right">
                      <p className="text-lg font-serif text-gray-900">{currency}{item.amount}</p>
                      <p className="text-[9px] font-bold text-gray-400 uppercase tracking-[0.2em] italic">Sacred Exchange</p>
                   </div>
                   
                   <div className="h-10">
                     {item.cancelled ? (
                       <span className="px-6 py-2 rounded-full bg-red-50 text-red-500 text-[10px] font-black uppercase tracking-widest border border-red-100 animate-in fade-in zoom-in duration-500">
                         Cancelled
                       </span>
                     ) : item.isCompleted ? (
                       <span className="px-6 py-2 rounded-full bg-emerald-600 text-white text-[10px] font-black uppercase tracking-widest shadow-xl shadow-emerald-200 animate-in fade-in zoom-in duration-500">
                         Fulfilled
                       </span>
                     ) : (
                       <button 
                         onClick={() => cancelAppointment(item._id)}
                         className="flex items-center gap-2 px-6 py-2 rounded-full bg-white border border-gray-100 text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-red-500 hover:bg-red-50 hover:border-red-100 transition-all duration-500"
                       >
                         Terminate Session
                       </button>
                     )}
                   </div>
                </div>

                {/* Aesthetic Hover Aura (Internal) */}
                <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-r from-emerald-50/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
              </div>
            ))
          ) : (
            <div className="h-64 flex flex-col items-center justify-center space-y-4 text-gray-300">
               <div className="text-5xl animate-float">🕊️</div>
               <p className="font-serif italic text-lg uppercase tracking-widest">The Sanctuary is quiet...</p>
            </div>
          )}
        </div>
        
        {/* --- BOTTOM DASHBOARD INFO --- */}
        <div className="mt-12 flex flex-col md:flex-row justify-between items-center gap-6 opacity-30 text-[9px] font-black uppercase tracking-[0.5em] text-emerald-950">
           <p>Last Sync: {new Date().toLocaleTimeString()}</p>
           <div className="flex gap-8">
             <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></div> Secure Gateway</span>
             <span>© AyurSutra Luxury Admin</span>
           </div>
        </div>
      </div>

      <style jsx>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        .font-serif { font-family: 'Playfair Display', serif; }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }
        .animate-float { animation: float 6s ease-in-out infinite; }
      `}</style>
    </div>
  );
};

export default AllAppointments;