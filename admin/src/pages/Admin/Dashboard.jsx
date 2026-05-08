// import React, { useContext, useEffect } from "react";
// import { AdminContext } from "../../context/AdminContext";
// import { assets } from "../../assets/assets";
// import { AppContext } from "../../context/AppContext";

// const Dashboard = () => {
//   const { aToken, getDashData, cancelAppointment, dashData } =
//     useContext(AdminContext);

//   const { slotDateFormat } = useContext(AppContext);

//   useEffect(() => {
//     if (aToken) {
//       getDashData();
//     }
//   }, [aToken]);

//   return (
//     dashData && (
//       <div className="min-h-screen bg-background">
//         {/* Main content */}
//         <div className="px-4 sm:px-6 lg:px-8 py-8">
//           {/* Hero Section */}
//           <section className="relative bg-primary rounded-lg mb-8 overflow-hidden">
//             <div className="px-6 md:px-10 lg:px-20 py-10 md:py-16">
//               <div className="relative z-10">
//                 <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl text-primary-foreground font-semibold leading-tight mb-4">
//                   🏥 Welcome to <br /> 
//                   <span className="text-accent">Admin </span> <br />
//                 </h1>
// <p className="text-white font-body text-lg leading-relaxed">
//   Manage your wellness center operations and track performance metrics.
// </p>

//               </div>
//               {/* Background decoration */}
//               <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-accent/10 to-transparent"></div>
//               <div className="absolute bottom-0 left-0 w-1/4 h-1/2 bg-gradient-to-tr from-secondary/10 to-transparent"></div>
//             </div>
//           </section>

//           {/* Stats Cards */}
// {/* Stats Cards */}
// <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
//   {/* Doctors Card */}
//   <div className="bg-card rounded-lg p-6 shadow-breathing hover:shadow-elevated transition-all duration-300 group cursor-pointer border border-border hover:border-earth/20">
//     <div className="flex items-center gap-4">
//       <div className="w-14 h-14 bg-gradient-to-r from-earth to-sage rounded-xl flex items-center justify-center shadow-breathing group-hover:scale-110 transition-transform">
//         <span className="text-2xl text-white">👨‍⚕️</span>
//       </div>
//       <div>
//         <p className="text-3xl font-heading font-bold text-foreground group-hover:text-earth transition-colors">
//           {dashData.doctors}
//         </p>
//         <p className="text-text-secondary font-body">Ayursutra Specialists</p>
//       </div>
//     </div>
//   </div>

//   {/* Therapy Sessions Card */}
//   <div className="bg-card rounded-lg p-6 shadow-breathing hover:shadow-elevated transition-all duration-300 group cursor-pointer border border-border hover:border-earth/20">
//     <div className="flex items-center gap-4">
//       <div className="w-14 h-14 bg-gradient-to-r from-earth to-sage rounded-xl flex items-center justify-center shadow-breathing group-hover:scale-110 transition-transform">
//         <span className="text-2xl text-white">🌿</span>
//       </div>
//       <div>
//         <p className="text-3xl font-heading font-bold text-foreground group-hover:text-earth transition-colors">
//           {dashData.appointments}
//         </p>
//         <p className="text-text-secondary font-body">Therapy Sessions</p>
//       </div>
//     </div>
//   </div>

//   {/* Patients Card */}
//   <div className="bg-card rounded-lg p-6 shadow-breathing hover:shadow-elevated transition-all duration-300 group cursor-pointer border border-border hover:border-earth/20">
//     <div className="flex items-center gap-4">
//       <div className="w-14 h-14 bg-gradient-to-r from-earth to-sage rounded-xl flex items-center justify-center shadow-breathing group-hover:scale-110 transition-transform">
//         <span className="text-2xl text-white">🧘‍♀️</span>
//       </div>
//       <div>
//         <p className="text-3xl font-heading font-bold text-foreground group-hover:text-earth transition-colors">
//           {dashData.patients}
//         </p>
//         <p className="text-text-secondary font-body">Wellness Seekers</p>
//       </div>
//     </div>
//   </div>
// </div>



//           {/* Latest Appointments */}
//           <div className="bg-card rounded-lg p-6 md:p-8 shadow-breathing">
//             <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border">
//               <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
//                 <span className="text-primary text-lg">📅</span>
//               </div>
//               <div>
//                 <h2 className="text-xl font-heading font-semibold text-foreground">Latest Therapy Bookings</h2>
//                 <p className="text-sm text-text-secondary font-body">Recent therapy session appointments</p>
//               </div>
//             </div>

//           <div className="space-y-4">
//             {dashData.latestAppointments.length > 0 ? (
//               dashData.latestAppointments.map((item, index) => (
//                 <div
//                   className="flex items-center gap-4 p-4 rounded-lg hover:bg-muted/50 transition-all duration-200 border border-transparent hover:border-primary/20"
//                   key={index}
//                 >
//                   <img
//                     className="w-12 h-12 rounded-full object-cover shadow-breathing"
//                     src={item.docData.image}
//                     alt={item.docData.name}
//                   />
//                   <div className="flex-1">
//                     <p className="font-heading font-semibold text-foreground mb-1">
//                       Dr. {item.docData.name}
//                     </p>
//                     <p className="text-sm text-text-secondary font-body">
//                       🗓 {slotDateFormat(item.slotDate)} • {item.slotTime}
//                     </p>
//                     <p className="text-sm text-primary font-body">
//                       {item.docData.speciality}
//                     </p>
//                   </div>
//                   <div className="text-right">
//                     {item.cancelled ? (
//                       <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-error/10 text-error border border-error/20">
//                         ❌ Cancelled
//                       </span>
//                     ) : item.isCompleted ? (
//                       <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-success/10 text-success border border-success/20">
//                         ✅ Completed
//                       </span>
//                     ) : (
//                       <div className="space-y-2">
//                         <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-warning/10 text-warning border border-warning/20">
//                           ⏳ Upcoming
//                         </span>
//                         <button
//                           onClick={() => cancelAppointment(item._id)}
//                           className="block w-full text-xs text-error hover:bg-error/5 px-2 py-1 rounded transition-colors"
//                         >
//                           Cancel
//                         </button>
//                       </div>
//                     )}
//                   </div>
//                 </div>
//               ))
//             ) : (
//               <div className="text-center py-12">
//                 <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
//                   <span className="text-2xl">📅</span>
//                 </div>
//                 <h3 className="font-heading font-semibold text-foreground mb-2">No Recent Bookings</h3>
//                 <p className="text-text-secondary font-body">New therapy appointments will appear here</p>
//               </div>
//             )}
//           </div>
//         </div>
//         </div>
//       </div>
//     )
//   );
// };

// export default Dashboard;






import React, { useContext, useEffect, useState } from "react";
import { AdminContext } from "../../context/AdminContext";
import { assets } from "../../assets/assets";
import { AppContext } from "../../context/AppContext";

const Dashboard = () => {
  const { aToken, getDashData, cancelAppointment, dashData } = useContext(AdminContext);
  const { slotDateFormat } = useContext(AppContext);
  const [greeting, setGreeting] = useState("Welcome");

  useEffect(() => {
    if (aToken) {
      getDashData();
    }
    const hour = new Date().getHours();
    if (hour < 12) setGreeting("Good Morning");
    else if (hour < 18) setGreeting("Good Afternoon");
    else setGreeting("Good Evening");
  }, [aToken]);

  return (
    dashData && (
      <div className="min-h-screen bg-[#F8F9F7] font-body text-[#3A4738]">
        <div className="px-4 sm:px-6 lg:px-12 py-10 max-w-7xl mx-auto">
          
          {/* --- Hero Section: Subtle Sage Theme --- */}
          <section className="relative bg-[#DDE5D7] rounded-[2rem] mb-12 overflow-hidden shadow-sm border border-[#CED9C6]">
            <div className="px-8 md:px-16 py-12 md:py-20 relative z-10">
              <div className="max-w-2xl">
                <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl text-[#3A4738] font-bold leading-tight mb-4">
                  {greeting}, <br /> 
                  <span className="text-[#6B8E23] italic font-medium">Admin!</span>
                </h1>
                <p className="text-[#5B6B59] text-lg md:text-xl max-w-md leading-relaxed opacity-90">
                  Nurture your wellness center's growth and monitor daily healing sessions.
                </p>
              </div>
            </div>
            {/* Subtle Organic Shapes */}
            <div className="absolute top-[-10%] right-[-5%] w-72 h-72 bg-[#A3B18A]/20 rounded-full blur-[60px]"></div>
            <div className="absolute bottom-0 right-0 w-1/4 h-full bg-gradient-to-l from-white/20 to-transparent"></div>
          </section>

          {/* --- Stats Cards: Soft Green Palette --- */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {[
              { label: "Ayursutra Specialists", value: dashData.doctors, icon: "👨‍⚕️", sub: "Active Practitioners" },
              { label: "Therapy Sessions", value: dashData.appointments, icon: "🌿", sub: "Total Bookings" },
              { label: "Wellness Seekers", value: dashData.patients, icon: "🧘‍♀️", sub: "Patient Community" }
            ].map((stat, i) => (
              <div 
                key={i} 
                className="bg-white rounded-3xl p-8 border border-[#E9EDC9] shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 bg-[#F0F4ED] rounded-2xl flex items-center justify-center border border-[#DDE5D7] group-hover:scale-110 transition-transform">
                    <span className="text-3xl">{stat.icon}</span>
                  </div>
                  <div>
                    <p className="text-4xl font-heading font-bold text-[#3A4738] leading-none mb-1">
                      {stat.value}
                    </p>
                    <p className="text-[#8B9A84] font-medium text-xs uppercase tracking-widest">{stat.label}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* --- Latest Appointments: Clean & Aesthetic --- */}
          <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-sm border border-[#E9EDC9]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-10 pb-8 border-b border-[#F0F4ED]">
              <div className="flex items-center gap-5">
                <div className="w-12 h-12 bg-[#F0F4ED] rounded-xl flex items-center justify-center text-[#588157]">
                  <span className="text-2xl">📅</span>
                </div>
                <div>
                  <h2 className="text-2xl font-heading font-bold text-[#3A4738] tracking-tight">Latest Therapy Bookings</h2>
                  <p className="text-[#8B9A84] text-sm">Reviewing the latest arrivals at the sanctuary</p>
                </div>
              </div>
              <button className="text-[#588157] font-bold hover:bg-[#F0F4ED] transition-all px-6 py-2 rounded-xl border border-[#DDE5D7]">
                View All
              </button>
            </div>

            <div className="space-y-6">
              {dashData.latestAppointments.length > 0 ? (
                dashData.latestAppointments.map((item, index) => (
                  <div
                    className="group flex flex-col md:flex-row md:items-center gap-6 p-6 rounded-2xl bg-transparent hover:bg-[#F8F9F7] transition-all duration-300 border border-transparent hover:border-[#DDE5D7]"
                    key={index}
                  >
                    <div className="relative shrink-0">
                      <img
                        className="w-14 h-14 rounded-xl object-cover shadow-sm ring-2 ring-[#F0F4ED]"
                        src={item.docData.image}
                        alt={item.docData.name}
                      />
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-1">
                        <p className="text-lg font-heading font-bold text-[#3A4738]">
                          Dr. {item.docData.name}
                        </p>
                        <span className="bg-[#E9EDC9] text-[#588157] text-[10px] px-2 py-0.5 rounded-md font-bold uppercase tracking-wider">
                          {item.docData.speciality}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-[#8B9A84] text-sm">
                        <span className="flex items-center gap-1.5 font-medium">
                          🗓 {slotDateFormat(item.slotDate)}
                        </span>
                        <span className="flex items-center gap-1.5 font-medium">
                          🕒 {item.slotTime}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 self-end md:self-center">
                      {item.cancelled ? (
                        <span className="px-4 py-1.5 rounded-lg text-[11px] font-bold bg-[#FFF1F0] text-[#FF4D4F] border border-[#FFA39E]/20">
                          Cancelled
                        </span>
                      ) : item.isCompleted ? (
                        <span className="px-4 py-1.5 rounded-lg text-[11px] font-bold bg-[#F6FFED] text-[#52C41A] border border-[#B7EB8F]/20">
                          Completed
                        </span>
                      ) : (
                        <div className="flex items-center gap-3">
                          <span className="px-4 py-1.5 rounded-lg text-[11px] font-bold bg-[#FFFBE6] text-[#FAAD14] border border-[#FFE58F]/20">
                            Upcoming
                          </span>
                          <button
                            onClick={() => cancelAppointment(item._id)}
                            className="p-2 rounded-lg text-slate-300 hover:text-red-400 hover:bg-red-50 transition-all"
                          >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-20">
                  <h3 className="text-xl font-heading font-bold text-[#8B9A84]/40 uppercase tracking-widest">No Activity</h3>
                  <p className="text-[#8B9A84]/60 text-sm mt-2 font-medium italic">The booking log is currently empty.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    )
  );
};

export default Dashboard;