// // import React, { useContext, useEffect, useState } from "react";
// // import { useNavigate, useParams } from "react-router-dom";
// // import { AppContext } from "../context/AppContext";
// // import ModernHeader from '../components/ui/Header';
// // import Button from '../components/ui/Button';

// // const Doctors = () => {
// //   const { speciality } = useParams();
// //   const [filterDoc, setFilterDoc] = useState([]);
// //   const [showFilter, setShowFilter] = useState(false);

// //   const navigate = useNavigate();

// //   const { doctors, token, userData, setUserData, setToken } = useContext(AppContext);
  
// //   const handleLogout = () => {
// //     localStorage.removeItem('token');
// //     setUserData(false);
// //     setToken('');
// //     navigate('/');
// //   };

// //   const applyFilter = () => {
// //     if (speciality) {
// //       setFilterDoc(doctors.filter((doc) => doc.speciality === speciality));
// //     } else {
// //       setFilterDoc(doctors);
// //     }
// //   };

// //   useEffect(() => {
// //     applyFilter();
// //   }, [doctors, speciality]);

// //   return (
// //     <div className="min-h-screen bg-background">
// //       <ModernHeader
// //         userRole="patient"
// //         isAuthenticated={!!token}
// //         userName={userData?.name || "User"} 
// //         onLogout={handleLogout}
// //       />
      
// //       <main className="pt-16">
// //         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
// //           <div className="mb-8">
// //             <h1 className="font-heading text-3xl font-semibold text-foreground mb-2">
// //               Find Your PanchKarma Specialist
// //             </h1>
// //             <p className="font-body text-text-secondary">
// //               Browse through our certified PanchKarma specialists and book your detoxification therapy.
// //             </p>
// //           </div>
// //           <div className="flex flex-col lg:flex-row items-start gap-8">
// //             <Button
// //               variant={showFilter ? "default" : "outline"}
// //               size="sm"
// //               className="lg:hidden mb-4"
// //               onClick={() => setShowFilter((prev) => !prev)}
// //             >
// //               {showFilter ? "Hide Filters" : "Show Filters"}
// //             </Button>
// //             <div
// //               className={`lg:w-64 flex-col gap-3 ${
// //                 showFilter ? "flex" : "hidden lg:flex"
// //               }`}
// //             >
// //               <div className="bg-card rounded-lg p-4 shadow-breathing">
// //                 <h3 className="font-heading font-medium text-foreground mb-4">
// //                   Filter by PanchKarma Therapy
// //                 </h3>
// //                 <div className="space-y-2">
// //                   <button
// //                     onClick={() =>
// //                       speciality === "Vamana Therapy"
// //                         ? navigate("/doctors")
// //                         : navigate("/doctors/Vamana Therapy")
// //                     }
// //                     className={`w-full text-left px-3 py-2 rounded-md text-sm font-body transition-breathing focus-ring ${
// //                       speciality === "Vamana Therapy"
// //                         ? "bg-primary text-primary-foreground"
// //                         : "text-text-secondary hover:text-foreground hover:bg-muted"
// //                     }`}
// //                   >
// //                     Vamana Therapy (Emesis)
// //                   </button>
// //                   <button
// //                     onClick={() =>
// //                       speciality === "Virechana Therapy"
// //                         ? navigate("/doctors")
// //                         : navigate("/doctors/Virechana Therapy")
// //                     }
// //                     className={`w-full text-left px-3 py-2 rounded-md text-sm font-body transition-breathing focus-ring ${
// //                       speciality === "Virechana Therapy" 
// //                         ? "bg-primary text-primary-foreground" 
// //                         : "text-text-secondary hover:text-foreground hover:bg-muted"
// //                     }`}
// //                   >
// //                     Virechana Therapy (Purgation)
// //                   </button>
// //                   <button
// //                     onClick={() =>
// //                       speciality === "Basti Therapy"
// //                         ? navigate("/doctors")
// //                         : navigate("/doctors/Basti Therapy")
// //                     }
// //                     className={`w-full text-left px-3 py-2 rounded-md text-sm font-body transition-breathing focus-ring ${
// //                       speciality === "Basti Therapy" 
// //                         ? "bg-primary text-primary-foreground" 
// //                         : "text-text-secondary hover:text-foreground hover:bg-muted"
// //                     }`}
// //                   >
// //                     Basti Therapy (Enema)
// //                   </button>
// //                   <button
// //                     onClick={() =>
// //                       speciality === "Nasya Therapy"
// //                         ? navigate("/doctors")
// //                         : navigate("/doctors/Nasya Therapy")
// //                     }
// //                     className={`w-full text-left px-3 py-2 rounded-md text-sm font-body transition-breathing focus-ring ${
// //                       speciality === "Nasya Therapy" 
// //                         ? "bg-primary text-primary-foreground" 
// //                         : "text-text-secondary hover:text-foreground hover:bg-muted"
// //                     }`}
// //                   >
// //                     Nasya Therapy (Nasal)
// //                   </button>
// //                   <button
// //                     onClick={() =>
// //                       speciality === "Raktamokshana Therapy"
// //                         ? navigate("/doctors")
// //                         : navigate("/doctors/Raktamokshana Therapy")
// //                     }
// //                     className={`w-full text-left px-3 py-2 rounded-md text-sm font-body transition-breathing focus-ring ${
// //                       speciality === "Raktamokshana Therapy" 
// //                         ? "bg-primary text-primary-foreground" 
// //                         : "text-text-secondary hover:text-foreground hover:bg-muted"
// //                     }`}
// //                   >
// //                     Raktamokshana (Bloodletting)
// //                   </button>
// //                   <button
// //                     onClick={() =>
// //                       speciality === "Complete PanchKarma"
// //                         ? navigate("/doctors")
// //                         : navigate("/doctors/Complete PanchKarma")
// //                     }
// //                     className={`w-full text-left px-3 py-2 rounded-md text-sm font-body transition-breathing focus-ring ${
// //                       speciality === "Complete PanchKarma"
// //                         ? "bg-primary text-primary-foreground"
// //                         : "text-text-secondary hover:text-foreground hover:bg-muted"
// //                     }`}
// //                   >
// //                     Complete PanchKarma Program
// //                   </button>
// //                 </div>
// //               </div>
// //             </div>
// //             <div className="flex-1">
// //               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
// //                 {filterDoc.map((item, index) => (
// //                   <div
// //                     onClick={() => navigate(`/appointment/${item._id}`)}
// //                     className="bg-card rounded-xl overflow-hidden cursor-pointer hover-lift shadow-breathing hover:shadow-elevated transition-all duration-300"
// //                     key={index}
// //                   >
// //                     <div className="aspect-w-4 aspect-h-3 bg-muted">
// //                       <img 
// //                         className="w-full h-48 object-cover" 
// //                         src={item.image} 
// //                         alt={item.name}
// //                       />
// //                     </div>
// //                     <div className="p-6">
// //                       <div className="flex items-center gap-2 mb-3">
// //                         <div
// //                           className={`w-2 h-2 rounded-full ${
// //                             item.available ? "bg-success" : "bg-muted-foreground"
// //                           }`}
// //                         ></div>
// //                         <span
// //                           className={`text-sm font-body ${
// //                             item.available ? "text-success" : "text-muted-foreground"
// //                           }`}
// //                         >
// //                           {item.available ? "Available" : "Not Available"}
// //                         </span>
// //                       </div>
// //                       <h3 className="font-heading text-lg font-semibold text-foreground mb-1">
// //                         {item.name}
// //                       </h3>
// //                       <p className="font-body text-sm text-text-secondary mb-4">
// //                         {item.speciality}
// //                       </p>
// //                       <Button
// //                         variant="outline"
// //                         size="sm"
// //                         className="w-full"
// //                         onClick={(e) => {
// //                           e.stopPropagation();
// //                           navigate(`/appointment/${item._id}`);
// //                         }}
// //                       >
// //                         Book Consultation
// //                       </Button>
// //                     </div>
// //                   </div>
// //                 ))}
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       </main>
// //     </div>
// //   );
// // };

// // export default Doctors;





// import React, { useContext, useEffect, useState } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import { AppContext } from "../context/AppContext";
// import ModernHeader from '../components/ui/Header';
// import Button from '../components/ui/Button';

// const Doctors = () => {
//   const { speciality } = useParams();
//   const [filterDoc, setFilterDoc] = useState([]);
//   const [showFilter, setShowFilter] = useState(false);

//   const navigate = useNavigate();
//   const { doctors, token, userData, setUserData, setToken } = useContext(AppContext);

//   const handleLogout = () => {
//     localStorage.removeItem('token');
//     setUserData(false);
//     setToken('');
//     navigate('/');
//   };

//   const applyFilter = () => {
//     if (speciality) {
//       setFilterDoc(doctors.filter((doc) => doc.speciality === speciality));
//     } else {
//       setFilterDoc(doctors);
//     }
//   };

//   useEffect(() => {
//     applyFilter();
//   }, [doctors, speciality]);

//   const therapies = [
//     { name: "Vamana Therapy", label: "Vamana (Emesis)" },
//     { name: "Virechana Therapy", label: "Virechana (Purgation)" },
//     { name: "Basti Therapy", label: "Basti (Enema)" },
//     { name: "Nasya Therapy", label: "Nasya (Nasal)" },
//     { name: "Raktamokshana Therapy", label: "Raktamokshana" },
//     { name: "Complete PanchKarma", label: "Full Program" }
//   ];

//   return (
//     <div className="min-h-screen bg-[#FDFBF9] text-[#1A1A1A]">
//       <ModernHeader
//         userRole="patient"
//         isAuthenticated={!!token}
//         userName={userData?.name || "User"}
//         onLogout={handleLogout}
//       />

//       <main className="pt-24 pb-20">
//         {/* --- Header Section --- */}
//         <div className="max-w-7xl mx-auto px-6 lg:px-16 mb-12 text-center md:text-left">
//           <div className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-[10px] font-bold tracking-[0.2em] uppercase mb-4">
//             Certified Practitioners
//           </div>
//           <h1 className="text-4xl md:text-5xl font-serif font-medium text-gray-900 mb-4">
//             Meet the <span className="italic font-light text-primary">Masters</span>
//           </h1>
//           <p className="text-gray-500 max-w-2xl font-light text-lg">
//             Every specialist at AyurSutra is a verified guardian of traditional Ayurvedic lineages, dedicated to your cellular rebirth.
//           </p>
//         </div>

//         {/* --- Dynamic Filter Bar --- */}
//         <div className="sticky top-20 z-30 bg-[#FDFBF9]/80 backdrop-blur-md border-y border-gray-100 mb-12">
//           <div className="max-w-7xl mx-auto px-6 py-4">
//             <div className="flex items-center gap-4 overflow-x-auto no-scrollbar pb-2">
//               <button
//                 onClick={() => navigate("/doctors")}
//                 className={`whitespace-nowrap px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 ${
//                   !speciality 
//                     ? "bg-primary text-white shadow-lg shadow-primary/20" 
//                     : "bg-white text-gray-400 border border-gray-100 hover:border-primary/30 hover:text-primary"
//                 }`}
//               >
//                 All Specialists
//               </button>
//               {therapies.map((item) => (
//                 <button
//                   key={item.name}
//                   onClick={() => speciality === item.name ? navigate("/doctors") : navigate(`/doctors/${item.name}`)}
//                   className={`whitespace-nowrap px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 ${
//                     speciality === item.name 
//                       ? "bg-primary text-white shadow-lg shadow-primary/20" 
//                       : "bg-white text-gray-400 border border-gray-100 hover:border-primary/30 hover:text-primary"
//                   }`}
//                 >
//                   {item.label}
//                 </button>
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* --- Doctors Grid --- */}
//         <div className="max-w-7xl mx-auto px-6 lg:px-16">
//           {filterDoc.length > 0 ? (
//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
//               {filterDoc.map((item, index) => (
//                 <div
//                   onClick={() => navigate(`/appointment/${item._id}`)}
//                   className="group bg-white rounded-[2rem] overflow-hidden cursor-pointer shadow-[0_10px_40px_-15px_rgba(0,0,0,0.05)] hover:shadow-[0_30px_60px_-20px_rgba(0,0,0,0.15)] transition-all duration-500 hover:-translate-y-2 border border-gray-50"
//                   key={index}
//                 >
//                   {/* Image Container */}
//                   <div className="relative h-72 overflow-hidden">
//                     <img 
//                       className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale-[20%] group-hover:grayscale-0" 
//                       src={item.image} 
//                       alt={item.name}
//                     />
//                     <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    
//                     {/* Floating Status */}
//                     <div className="absolute top-4 right-4">
//                       <div className={`px-3 py-1 rounded-full backdrop-blur-md border border-white/20 flex items-center gap-2 ${
//                         item.available ? "bg-emerald-500/20 text-emerald-100" : "bg-gray-500/20 text-gray-100"
//                       }`}>
//                         <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${item.available ? "bg-emerald-400" : "bg-gray-400"}`}></span>
//                         <span className="text-[10px] font-bold uppercase tracking-widest">{item.available ? "Active" : "Away"}</span>
//                       </div>
//                     </div>
//                   </div>

//                   {/* Content Container */}
//                   <div className="p-8">
//                     <p className="text-[10px] font-bold text-primary uppercase tracking-[0.2em] mb-2">{item.speciality}</p>
//                     <h3 className="text-2xl font-serif text-gray-900 mb-1 group-hover:text-primary transition-colors">
//                       {item.name}
//                     </h3>
//                     <p className="text-gray-400 text-sm font-light mb-6 italic">Certified PanchKarma Expert</p>
                    
//                     <button className="w-full py-4 rounded-xl border border-gray-100 group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all duration-300 text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2">
//                       Request Consultation <span className="opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all">→</span>
//                     </button>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           ) : (
//             <div className="py-32 text-center bg-white rounded-[3rem] border border-dashed border-gray-200">
//                <p className="text-gray-400 font-serif italic text-xl">No practitioners found for this therapy.</p>
//                <button onClick={()=>navigate('/doctors')} className="mt-4 text-primary font-bold border-b border-primary/20">View all masters</button>
//             </div>
//           )}
//         </div>
//       </main>

//       {/* Footer is typically handled globally, but ensuring consistent background */}
//       <style jsx>{`
//         .no-scrollbar::-webkit-scrollbar { display: none; }
//         .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
//       `}</style>
//     </div>
//   );
// };

// export default Doctors;





import React, { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import ModernHeader from '../components/ui/Header';

const Doctors = () => {
  const { speciality } = useParams();
  const [filterDoc, setFilterDoc] = useState([]);
  const navigate = useNavigate();
  const { doctors, token, userData, setUserData, setToken } = useContext(AppContext);

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUserData(false);
    setToken('');
    navigate('/');
  };

  const applyFilter = () => {
    if (speciality) {
      setFilterDoc(doctors.filter((doc) => doc.speciality === speciality));
    } else {
      setFilterDoc(doctors);
    }
  };

  useEffect(() => {
    applyFilter();
  }, [doctors, speciality]);

  const therapies = [
    { name: "Vamana Therapy", label: "Vamana (Emesis)" },
    { name: "Virechana Therapy", label: "Virechana (Purgation)" },
    { name: "Basti Therapy", label: "Basti (Enema)" },
    { name: "Nasya Therapy", label: "Nasya (Nasal)" },
    { name: "Raktamokshana Therapy", label: "Raktamokshana" },
    { name: "Complete PanchKarma", label: "Full Program" }
  ];

  return (
    <div className="min-h-screen bg-[#FDFBF9] text-[#1A1A1A]">
      <ModernHeader
        userRole="patient"
        isAuthenticated={!!token}
        userName={userData?.name || "User"}
        onLogout={handleLogout}
      />

      <main className="pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-16 mb-12 text-center md:text-left">
          <div className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-[10px] font-bold tracking-[0.2em] uppercase mb-4">
            Certified Practitioners
          </div>
          <h1 className="text-4xl md:text-5xl font-serif font-medium text-gray-900 mb-4">
            Meet the <span className="italic font-light text-primary">Masters</span>
          </h1>
          <p className="text-gray-500 max-w-2xl font-light text-lg">
            Every specialist at AyurSutra is a verified guardian of traditional Ayurvedic lineages.
          </p>
        </div>

        <div className="sticky top-20 z-30 bg-[#FDFBF9]/80 backdrop-blur-md border-y border-gray-100 mb-12">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="flex items-center gap-4 overflow-x-auto no-scrollbar pb-2">
              <button
                onClick={() => navigate("/doctors")}
                className={`whitespace-nowrap px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 ${!speciality ? "bg-primary text-white shadow-lg" : "bg-white text-gray-400 border border-gray-100"}`}
              >
                All Specialists
              </button>
              {therapies.map((item) => (
                <button
                  key={item.name}
                  onClick={() => speciality === item.name ? navigate("/doctors") : navigate(`/doctors/${item.name}`)}
                  className={`whitespace-nowrap px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 ${speciality === item.name ? "bg-primary text-white shadow-lg" : "bg-white text-gray-400 border border-gray-100"}`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filterDoc.map((item, index) => (
              <div
                key={index}
                onClick={() => navigate(`/appointment/${item._id}`)}
                className="group bg-white rounded-[2rem] overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2 border border-gray-50"
              >
                <div className="relative h-72 overflow-hidden">
                  <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src={item.image} alt={item.name} />
                  <div className="absolute top-4 right-4">
                    <div className={`px-3 py-1 rounded-full backdrop-blur-md flex items-center gap-2 ${item.available ? "bg-emerald-500/20 text-emerald-100" : "bg-gray-500/20 text-gray-100"}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${item.available ? "bg-emerald-400" : "bg-gray-400"}`}></span>
                      <span className="text-[10px] font-bold uppercase tracking-widest">{item.available ? "Active" : "Away"}</span>
                    </div>
                  </div>
                </div>
                <div className="p-8">
                  <p className="text-[10px] font-bold text-primary uppercase tracking-[0.2em] mb-2">{item.speciality}</p>
                  <h3 className="text-2xl font-serif text-gray-900 mb-1 group-hover:text-primary transition-colors">{item.name}</h3>
                  <button className="w-full mt-4 py-4 rounded-xl border border-gray-100 group-hover:bg-primary group-hover:text-white transition-all text-xs font-bold uppercase tracking-widest">
                    Request Consultation
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Doctors;