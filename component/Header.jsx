// "use client"
// import React, { useState } from "react";
// import { Link, NavLink } from "react-router-dom";
// // import { sitename } from "../../constants";

// export default function Header() {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [navLinks, setNavLinks] = useState([
//     { name: "Home", path: "/" },
//     { name: "Predict", path: "/predict" },
//     { name: "Preference", path: "/preference" },
//     { name: "Cutoffs", path: "/cutoff" },
//     { name: "PYQ", path: "/pyq" },
//     { name: "About", path: "/about" },
//     { name: "Admin", path: "/admin" }
//   ]);

//   return (
//     <header className="shadow sticky z-50 top-0 bg-gradient-to-r from-red-900 to-red-700">
//       <nav className="px-4 lg:px-6 py-3">
//         <div className="flex flex-wrap justify-between items-center mx-auto max-w-screen-xl">
//           <div className="flex items-center justify-between w-full lg:w-auto">
//             <Link to="/" className="flex items-center space-x-2">
//               <svg
//                 className="w-8 h-8 text-white"
//                 fill="currentColor"
//                 viewBox="0 0 20 20"
//                 xmlns="http://www.w3.org/2000/svg"
//               >
//                 <path
//                   fillRule="evenodd"
//                   d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z"
//                   clipRule="evenodd"
//                 />
//               </svg>
//               <h1 className="text-white text-xl font-bold hover:text-gray-200 transition-colors">
//                 {/* {sitename} */}
//               </h1>
//             </Link>

//             {/* Mobile menu button */}
//             <button
//               onClick={() => setIsMenuOpen(!isMenuOpen)}
//               type="button"
//               className="inline-flex items-center p-2 ml-3 text-sm text-white rounded-lg lg:hidden hover:bg-red-800 focus:outline-none focus:ring-2 focus:ring-red-200"
//               aria-controls="mobile-menu"
//               aria-expanded={isMenuOpen}
//             >
//               <span className="sr-only">Open main menu</span>
//               <svg
//                 className={`w-6 h-6 ${isMenuOpen ? "hidden" : "block"}`}
//                 fill="currentColor"
//                 viewBox="0 0 20 20"
//                 xmlns="http://www.w3.org/2000/svg"
//               >
//                 <path
//                   fillRule="evenodd"
//                   d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
//                   clipRule="evenodd"
//                 />
//               </svg>
//               <svg
//                 className={`w-6 h-6 ${isMenuOpen ? "block" : "hidden"}`}
//                 fill="currentColor"
//                 viewBox="0 0 20 20"
//                 xmlns="http://www.w3.org/2000/svg"
//               >
//                 <path
//                   fillRule="evenodd"
//                   d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
//                   clipRule="evenodd"
//                 />
//               </svg>
//             </button>
//           </div>

//           <div
//             className={`${
//               isMenuOpen ? "block" : "hidden"
//             } w-full lg:flex lg:items-center lg:w-auto`}
//             id="mobile-menu"
//           >
//             <ul className="flex flex-col mt-4 lg:flex-row lg:space-x-8 lg:mt-0">
//               {navLinks.map((link, index) => (
//                 <li key={index}>
//                   <NavLink
//                     to={link.path}
//                     onClick={() => setIsMenuOpen(false)}
//                     className={({ isActive }) =>
//                       `block py-2 px-3 rounded-lg text-white hover:bg-red-800 transition-colors ${
//                         isActive ? "bg-red-900 font-semibold" : ""
//                       }`
//                     }
//                   >
//                     {link.name}
//                   </NavLink>
//                 </li>
//               ))}
//             </ul>
//           </div>
//         </div>
//       </nav>
//     </header>
//   );
// }
