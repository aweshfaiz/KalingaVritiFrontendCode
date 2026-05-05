// // // src/app/Organisation_Module/settings/SettingsClient.tsx
// // 'use client';
// // import React, { useState } from 'react';
// // import Header from '../../../features/organisation/components/Header';
// // import { Plus, Trash2, AlertTriangle, Check } from 'lucide-react';

// // export default function SettingsClient({org}:{org:any}) {
// //     const [notifications, setNotifications] = useState({
// //         messages: true,
// //         enquiries: true,
// //         comments: false,
// //         follows: false
// //     });
// // const [name, setName] = useState(org.name || '')
// // const [tagline, setTagline] = useState(org.tagline || '')
// // const [website, setWebsite] = useState(org.website || '')
// // const [email, setEmail] = useState(org.contact_email || '')
// //     const toggleNotification = (key: keyof typeof notifications) => {
// //         setNotifications(prev => ({ ...prev, [key]: !prev[key] }));
// //     };

// //     return (
// //         <div className="pb-12">

// //             <div className="mb-6">
// //                 <h2 className="text-xl   text-gray-900">Settings</h2>
// //                 <p className="text-sm text-gray-500">Manage page configuration</p>
// //             </div>

// //             <div className="space-y-8 max-w-4xl">

// //                 {/* Institute Information */}
// //                 <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
// //                     <h3 className="text-sm font-semibold text-gray-700 mb-6">Page Information</h3>

// //                     <div className="space-y-5">
// //                         <div>
// //                             <label className="block text-xs font-semibold text-gray-600 mb-1.5">Page Name</label>
// //                             <input
// //                                 type="text"
// // value={org?.name || ''}
// // onChange={(e) => setName(e.target.value)} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-1 focus:ring-[#8B1E1E]"
// //                             />
// //                         </div>

// //                         <div>
// //                             <label className="block text-xs font-semibold text-gray-600 mb-1.5">Tagline</label>
// //                             <textarea
// //                                 className="w-full border border-gray-200 rounded-xl px-4  py-2.5  text-sm outline-none focus:ring-1 focus:ring-[#8B1E1E] min-h-[10px] resize-none"
// //                             />
// //                         </div>

// //                         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
// //                             <div>
// //                                 <label className="block text-xs font-semibold text-gray-600 mb-1.5">Website</label>
// //                                 <input
// //                                     type="text"
// //                                     defaultValue="www.easternclassical.in"
// //                                     className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-1 focus:ring-[#8B1E1E]"
// //                                 />
// //                             </div>
// //                             <div>
// //                                 <label className="block text-xs font-semibold text-gray-600 mb-1.5">Contact Email</label>
// //                                 <input
// //                                     type="text"
// //                                     defaultValue="hello@easternclassical.in"
// //                                     className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-1 focus:ring-[#8B1E1E]"
// //                                 />
// //                             </div>
// //                         </div>

// //                         <div className="pt-2">
// //                             <button className="bg-[#8B1E1E] text-white px-6 py-2.5 rounded-xl text-sm font-medium hover:bg-[#6D0E0E] transition-colors shadow-sm shadow-red-900/10">
// //                                 Save Changes
// //                             </button>
// //                         </div>
// //                     </div>
// //                 </div>

// //                 {/* Page Roles */}
// //                 <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
// //                     <div className="flex justify-between items-center mb-6">
// //                         <h3 className="text-sm font-semibold text-gray-700">Page Roles</h3>
// //                         <button className="text-xs text-[#8B1E1E] border border-[#8B1E1E]/20 bg-[#FFF5F5] px-3 py-1.5 rounded-lg font-medium hover:bg-[#FFE0E0] transition-colors flex items-center gap-1">
// //                             <Plus className="w-3 h-3" /> Add Admin
// //                         </button>
// //                     </div>

// //                     <div className="space-y-4">
// //                         <div className="flex items-center justify-between p-4 border border-gray-100 rounded-2xl hover:bg-gray-50 transition-colors">
// //                             <div className="flex items-center gap-3">
// //                                 <div className="w-10 h-10 bg-[#8B1E1E] rounded-full flex items-center justify-center text-white text-xs font-medium">
// //                                     MP
// //                                 </div>
// //                                 <div>
// //                                     <h4 className="text-sm font-semibold text-gray-900">Dr. Madhavi Patnaik</h4>
// //                                     <p className="text-[10px] text-gray-400">madhavi@nrityakala.org</p>
// //                                 </div>
// //                             </div>
// //                             <span className="text-[10px] text-[#8B1E1E] bg-[#FFF5F5] px-2 py-1 rounded font-medium">Owner</span>
// //                         </div>

// //                         <div className="flex items-center justify-between p-4 border border-gray-100 rounded-2xl hover:bg-gray-50 transition-colors">
// //                             <div className="flex items-center gap-3">
// //                                 <div className="w-10 h-10 bg-[#C62828] rounded-full flex items-center justify-center text-white text-xs font-medium">
// //                                     SM
// //                                 </div>
// //                                 <div>
// //                                     <h4 className="text-sm font-semibold text-gray-900">Guru Sanjay Mishra</h4>
// //                                     <p className="text-[10px] text-gray-400">sanjay@nrityakala.org</p>
// //                                 </div>
// //                             </div>
// //                             <div className="flex items-center gap-4">
// //                                 <span className="text-[10px] text-orange-600 bg-orange-50 px-2 py-1 rounded font-medium">Admin</span>
// //                                 <button className="text-gray-400 hover:text-red-500">
// //                                     <Trash2 className="w-4 h-4" />
// //                                 </button>
// //                             </div>
// //                         </div>
// //                     </div>
// //                 </div>

// //                 {/* Notifications */}
// //                 <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
// //                     <h3 className="text-sm font-semibold text-gray-700 mb-6">Notifications</h3>
// //                     <div className="space-y-4">
// //                         {Object.entries(notifications).map(([key, value]) => (
// //                             <div key={key} className="flex items-center justify-between">
// //                                 <span className="text-sm text-gray-600 capitalize">{key}</span>
// //                                 {/* Toggle Switch */}
// //                                 <button
// //                                     onClick={() => toggleNotification(key as keyof typeof notifications)}
// //                                     className={`w-11 h-6 flex items-center rounded-full p-1 transition-colors ${value ? 'bg-[#8B1E1E]' : 'bg-gray-200'
// //                                         }`}
// //                                 >
// //                                     <div
// //                                         className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${value ? 'translate-x-5' : 'translate-x-0'
// //                                             }`}
// //                                     />
// //                                 </button>
// //                             </div>
// //                         ))}
// //                     </div>
// //                 </div>

// //                 {/* Privacy & Visibility */}
// //                 <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
// //                     <h3 className="text-sm font-semibold text-gray-700 mb-6">Privacy & Visibility</h3>

// //                     <div className="space-y-5">
// //                         <div>
// //                             <label className="block text-xs font-semibold text-gray-600 mb-1.5">Page Visibility</label>
// //                             <input
// //                                 type="text"
// //                                 disabled
// //                                 className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none bg-gray-50"
// //                             />
// //                         </div>
// //                         {/* <div>
// //                             <label className="block text-xs font-semibold text-gray-600 mb-1.5">Who can send messages</label>
// //                             <input
// //                                 type="text"
// //                                 disabled
// //                                 className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none bg-gray-50"
// //                             />
// //                         </div> */}
// //                     </div>
// //                 </div>

// //                 {/* Danger Zone */}
// //                 <div className="border border-red-200 bg-red-50/30 rounded-3xl p-8 shadow-sm">
// //                     <div className="flex items-start gap-4">
// //                         <div className="p-2 bg-red-100 rounded-full shrink-0">
// //                             <AlertTriangle className="w-5 h-5 text-red-600" />
// //                         </div>
// //                         <div>
// //                             <h3 className="text-sm font-semibold text-red-600 mb-1">Danger Zone</h3>
// //                             <p className="text-xs text-gray-500 mb-4 leading-relaxed max-w-lg">
// //                                 Once you delete this page, there is no going back. All courses, posts, followers, and data will be permanently removed.
// //                             </p>
// //                             <button className="bg-[#C62828] text-white px-6 py-2.5 rounded-xl text-xs font-medium hover:bg-[#8B1E1E] transition-colors shadow-sm">
// //                                 Delete Page
// //                             </button>
// //                         </div>
// //                     </div>
// //                 </div>

// //             </div>

// //         </div>
// //     );
// // }




// 'use client';

// import React, { useState } from 'react';
// import { Plus, Trash2, AlertTriangle } from 'lucide-react';
// import { updateOrganization } from '@/lib/actions/organizations';
// import { addAdminToOrg, removeAdminFromOrg } from '@/lib/actions/memberships';
// import { searchUsers } from '@/lib/actions/users';
// import { useEffect } from 'react';
// import { useRouter } from "next/navigation";
// export default function SettingsClient({ org }: { org: any }) {
//  const [name, setName] = useState(org?.name || '');
// const [tagline, setTagline] = useState(org?.description || '');
// const [website, setWebsite] = useState(org?.website || '');
//   // const [email, setEmail] = useState(org?.contact_email || '');
//   const [loading, setLoading] = useState(false);
// const [showModal, setShowModal] = useState(false);
// const [query, setQuery] = useState('');
// const [results, setResults] = useState<any[]>([]);
// const [addingUserId, setAddingUserId] = useState<string | null>(null);
// const router = useRouter();
//   const [notifications, setNotifications] = useState({
//     messages: true,
//     enquiries: true,
//     comments: false,
//     follows: false,
//   });

//   const toggleNotification = (key: keyof typeof notifications) => {
//     setNotifications((prev) => ({ ...prev, [key]: !prev[key] }));
//   };

//   const handleSave = async () => {
//     try {
//       setLoading(true);

//       await updateOrganization(org.id, {
//         name,
//         description: tagline,
//         website,
//         // email,
//       });

//       alert('Updated successfully');
//     } catch (err) {
//       console.error(err);
//       alert('Failed to update');
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//   if (!query) {
//     setResults([]);
//     return;
//   }

//   const timeout = setTimeout(async () => {
//     try {
//       const res = await searchUsers(query);
//       setResults(res);
//     } catch (err) {
//       console.error(err);
//     }
//   }, 400);

//   return () => clearTimeout(timeout);
// }, [query]);
//     // <div className="pb-12">
//     //   <div className="mb-6">
//     //     <h2 className="text-xl text-gray-900">Settings</h2>
//     //     <p className="text-sm text-gray-500">Manage page configuration</p>
//     //   </div>

//     //   <div className="space-y-8 max-w-4xl">

//     //     {/* ================= Page Information ================= */}
//     //     <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
//     //       <h3 className="text-sm font-semibold text-gray-700 mb-6">
//     //         Page Information
//     //       </h3>

//     //       <div className="space-y-5">

//     //         <div>
//     //           <label className="block text-xs font-semibold text-gray-600 mb-1.5">
//     //             Page Name
//     //           </label>
//     //           <input
//     //             type="text"
//     //             value={name}
//     //             onChange={(e) => setName(e.target.value)}
//     //             className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-1 focus:ring-[#8B1E1E]"
//     //           />
//     //         </div>

//     //         <div>
//     //           <label className="block text-xs font-semibold text-gray-600 mb-1.5">
//     //             Tagline
//     //           </label>
//     //           <textarea
//     //             value={tagline}
//     //             onChange={(e) => setTagline(e.target.value)}
//     //             className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-1 focus:ring-[#8B1E1E] resize-none"
//     //           />
//     //         </div>

//     //         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//     //           <div>
//     //             <label className="block text-xs font-semibold text-gray-600 mb-1.5">
//     //               Website
//     //             </label>
//     //             <input
//     //               type="text"
//     //               value={website}
//     //               onChange={(e) => setWebsite(e.target.value)}
//     //               className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-1 focus:ring-[#8B1E1E]"
//     //             />
//     //           </div>

//     //           <div>
//     //             <label className="block text-xs font-semibold text-gray-600 mb-1.5">
//     //               Contact Email
//     //             </label>
//     //             <input
//     //               type="email"
//     //               value={email}
//     //               onChange={(e) => setEmail(e.target.value)}
//     //               className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-1 focus:ring-[#8B1E1E]"
//     //             />
//     //           </div>
//     //         </div>

//     //         <div className="pt-2">
//     //           <button
//     //             onClick={handleSave}
//     //             disabled={loading}
//     //             className="bg-[#8B1E1E] text-white px-6 py-2.5 rounded-xl text-sm font-medium hover:bg-[#6D0E0E] transition-colors disabled:opacity-50"
//     //           >
//     //             {loading ? 'Saving...' : 'Save Changes'}
//     //           </button>
//     //         </div>

//     //       </div>
//     //     </div>

//     //     {/* ================= Notifications ================= */}
//     //     <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
//     //       <h3 className="text-sm font-semibold text-gray-700 mb-6">
//     //         Notifications
//     //       </h3>

//     //       <div className="space-y-4">
//     //         {Object.entries(notifications).map(([key, value]) => (
//     //           <div key={key} className="flex items-center justify-between">
//     //             <span className="text-sm text-gray-600 capitalize">
//     //               {key}
//     //             </span>
//     //             <button
//     //               onClick={() =>
//     //                 toggleNotification(key as keyof typeof notifications)
//     //               }
//     //               className={`w-11 h-6 flex items-center rounded-full p-1 transition-colors ${
//     //                 value ? 'bg-[#8B1E1E]' : 'bg-gray-200'
//     //               }`}
//     //             >
//     //               <div
//     //                 className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${
//     //                   value ? 'translate-x-5' : 'translate-x-0'
//     //                 }`}
//     //               />
//     //             </button>
//     //           </div>
//     //         ))}
//     //       </div>
//     //     </div>

//     //     {/* ================= Danger Zone ================= */}
//     //     <div className="border border-red-200 bg-red-50/30 rounded-3xl p-8 shadow-sm">
//     //       <div className="flex items-start gap-4">
//     //         <div className="p-2 bg-red-100 rounded-full shrink-0">
//     //           <AlertTriangle className="w-5 h-5 text-red-600" />
//     //         </div>
//     //         <div>
//     //           <h3 className="text-sm font-semibold text-red-600 mb-1">
//     //             Danger Zone
//     //           </h3>
//     //           <p className="text-xs text-gray-500 mb-4 leading-relaxed max-w-lg">
//     //             Once you delete this page, there is no going back.
//     //           </p>
//     //           <button className="bg-[#C62828] text-white px-6 py-2.5 rounded-xl text-xs font-medium hover:bg-[#8B1E1E] transition-colors">
//     //             Delete Page
//     //           </button>
//     //         </div>
//     //       </div>
//     //     </div>

//     //   </div>
//     // </div>
//     return (
//   <div className="min-h-screen bg-[#F5EFEA] px-6 py-10">
//     <div className="max-w-5xl mx-auto space-y-8">

//       {/* Header */}
//       <div>
//         <h2 className="text-xl text-gray-900">Settings</h2>
//         <p className="text-sm text-gray-500">Manage page configuration</p>
//       </div>

//       {/* ================= Page Information ================= */}
//       <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
//         <h3 className="text-sm font-semibold text-gray-700 mb-6">
//           Page Information
//         </h3>

//         <div className="space-y-5">

//           <div>
//             <label className="block text-xs font-semibold text-gray-600 mb-2">
//               Page Name
//             </label>
//             <input
//               type="text"
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//               className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-1 focus:ring-[#8B1E1E]"
//             />
//           </div>

//           <div>
//             <label className="block text-xs font-semibold text-gray-600 mb-2">
//               Tagline
//             </label>
//             <textarea
//               value={tagline}
//               onChange={(e) => setTagline(e.target.value)}
//               className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm resize-none outline-none focus:ring-1 focus:ring-[#8B1E1E]"
//             />
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             <div>
//               <label className="block text-xs font-semibold text-gray-600 mb-2">
//                 Website
//               </label>
//               <input
//                 type="text"
//                 value={website}
//                 onChange={(e) => setWebsite(e.target.value)}
//                 className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-1 focus:ring-[#8B1E1E]"
//               />
//             </div>

//             {/* <div>
//               <label className="block text-xs font-semibold text-gray-600 mb-2">
//                 Contact Email
//               </label>
//               <input
//                 type="email"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-1 focus:ring-[#8B1E1E]"
//               />
//             </div> */}
//           </div>

//           <button
//             onClick={handleSave}
//             disabled={loading}
//             className="bg-[#8B1E1E] text-white px-6 py-3 rounded-xl text-sm font-medium shadow-sm hover:bg-[#6D0E0E] transition-colors disabled:opacity-50"
//           >
//             {loading ? 'Saving...' : 'Save Changes'}
//           </button>

//         </div>
//       </div>

//       {/* ================= Page Roles ================= */}
//       <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
//         <div className="flex justify-between items-center mb-6">
//           <h3 className="text-sm font-semibold text-gray-700">
//             Page Roles
//           </h3>

//          <button
//   disabled={addingUserId === user.id}
//   onClick={async () => {
//     try {
//       setAddingUserId(user.id);

//       await addAdminToOrg(org.id, user.id);

//       setShowModal(false);
//       setQuery('');
//       router.refresh();
//     } catch (err: any) {
//       alert(err.message);
//     } finally {
//       setAddingUserId(null);
//     }
//   }}
//   className="text-xs bg-[#8B1E1E] text-white px-3 py-1 rounded"
// >
//   {addingUserId === user.id ? 'Adding...' : 'Add'}
// </button>
//         </div>
// {showModal && (
//   <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
//     <div className="bg-white w-96 p-6 rounded-xl space-y-4">

//       <h3 className="text-sm font-semibold">Add Admin</h3>

//       <input
//         type="text"
//         placeholder="Search user..."
//         value={query}
//         onChange={(e) => setQuery(e.target.value)}
//         className="w-full border rounded px-3 py-2 text-sm"
//       />

//       <div className="max-h-40 overflow-y-auto space-y-2">
//         {results.map((user) => (
//           <div
//             key={user.id}
//             className="flex justify-between items-center p-2 hover:bg-gray-100 rounded"
//           >
//             <div>
//               <p className="text-sm">{user.display_name}</p>
//               <p className="text-xs text-gray-400">{user.email}</p>
//             </div>

//            <button
//   disabled={adding}
//   onClick={async () => {
//     try {
//       setAdding(true);
//       await addAdminToOrg(org.id, user.id); // ← only once
//       setShowModal(false);
//       setQuery('');
//       router.refresh(); // ← refresh to show new member
//     } catch (err: any) {
//       alert(err.message);
//     } finally {
//       setAdding(false);
//     }
//   }}
//   className="text-xs bg-[#8B1E1E] text-white px-3 py-1 rounded"
// >
//   {adding ? 'Adding...' : 'Add'}
// </button>
//           </div>
//         ))}
//       </div>

//       <button
//         onClick={() => setShowModal(false)}
//         className="text-xs text-gray-500"
//       >
//         Cancel
//       </button>

//     </div>
//   </div>
// )}
//         {/* Example Role Items */}
//     {org.members?.map((member: any) => (
//   <div
//     key={member.id}
//     className="flex items-center justify-between p-4 border border-gray-100 rounded-xl hover:bg-gray-50 transition mb-4"
//   >
//     <div className="flex items-center gap-3">
//       <div className="w-10 h-10 bg-[#8B1E1E] rounded-full flex items-center justify-center text-white text-xs font-medium">
//         {member.profiles?.display_name?.[0]?.toUpperCase() ?? '?'}
//       </div>
//       <div>
//         <h4 className="text-sm font-semibold text-gray-900">
//           {member.profiles?.display_name ?? 'Unknown'}
//         </h4>
//         <p className="text-xs text-gray-400">
//           {member.role}
//         </p>
//       </div>
//     </div>

//     <div className="flex items-center gap-4">
//       <span className="text-xs bg-[#FFF5F5] text-[#8B1E1E] px-3 py-1 rounded-full font-medium">
//         {member.accepted_at ? member.role : 'pending'}
//       </span>

//       {member.role !== 'owner' && (
//         <button
//           onClick={async () => {
//             if (!confirm('Remove this member?')) return;
//             try {
//               await removeAdminFromOrg(org.id, member.user_id);
//               router.refresh(); // ← use router.refresh instead of window.location.reload
//             } catch (err: any) {
//               alert(err.message);
//             }
//           }}
//         >
//           <Trash2 className="w-4 h-4 text-gray-400 hover:text-red-500 cursor-pointer" />
//         </button>
//       )}
//     </div>
//   </div>
// ))}
//       </div>

//       {/* ================= Notifications ================= */}
//       <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
//         <h3 className="text-sm font-semibold text-gray-700 mb-6">
//           Notifications
//         </h3>

//         <div className="space-y-4">
//           {Object.entries(notifications).map(([key, value]) => (
//             <div key={key} className="flex items-center justify-between">
//               <span className="text-sm text-gray-600 capitalize">
//                 {key}
//               </span>
//               <input
//                 type="checkbox"
//                 checked={value}
//                 onChange={() =>
//                   toggleNotification(key as keyof typeof notifications)
//                 }
//                 className="w-4 h-4 accent-[#8B1E1E]"
//               />
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* ================= Privacy ================= */}
//       <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
//         <h3 className="text-sm font-semibold text-gray-700 mb-6">
//           Privacy & Visibility
//         </h3>

//         <input
//           disabled
//           className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm bg-gray-50"
//         />
//       </div>

//       {/* ================= Danger Zone ================= */}
//       <div className="border border-red-300 bg-red-50 rounded-2xl p-8">
//         <div className="flex items-start gap-4">
//           <AlertTriangle className="w-5 h-5 text-red-600 mt-1" />
//           <div>
//             <h3 className="text-sm font-semibold text-red-600 mb-2">
//               Danger Zone
//             </h3>
//             <p className="text-xs text-gray-600 mb-6">
//               Once you delete this page, all data will be permanently removed.
//             </p>

//             <button className="bg-red-600 text-white px-6 py-2.5 rounded-xl text-sm font-medium hover:bg-red-700 transition">
//               Delete Page
//             </button>
//           </div>
//         </div>
//       </div>

//     </div>
//   </div>
// );
  
// }



'use client';

import React, { useState, useEffect } from 'react';
import { Plus, Trash2, AlertTriangle } from 'lucide-react';
import { updateOrganization } from '@/lib/actions/organizations';
import { addAdminToOrg, removeAdminFromOrg } from '@/lib/actions/memberships';
import { searchUsers } from '@/lib/actions/users';
import { useRouter } from 'next/navigation';

export default function SettingsClient({ org }: { org: any }) {
  const router = useRouter();

  /* ===============================
     STATE
  =============================== */

  const [name, setName] = useState(org?.name || '');
  const [tagline, setTagline] = useState(org?.description || '');
  const [website, setWebsite] = useState(org?.website || '');

  const [loading, setLoading] = useState(false);

  const [showModal, setShowModal] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<any[]>([]);
  const [addingUserId, setAddingUserId] = useState<string | null>(null);

  const [notifications, setNotifications] = useState({
    messages: true,
    enquiries: true,
    comments: false,
    follows: false,
  });

  /* ===============================
     SAVE ORG INFO
  =============================== */

  const handleSave = async () => {
    try {
      setLoading(true);

      await updateOrganization(org.id, {
        name,
        description: tagline,
        website,
      });

      alert('Updated successfully');
    } catch (err) {
      console.error(err);
      alert('Failed to update');
    } finally {
      setLoading(false);
    }
  };

  /* ===============================
     SEARCH USERS (DEBOUNCE)
  =============================== */

  useEffect(() => {
    if (!query) {
      setResults([]);
      return;
    }

    const timeout = setTimeout(async () => {
      try {
        const res = await searchUsers(query);
        setResults(res);
      } catch (err) {
        console.error(err);
      }
    }, 400);

    return () => clearTimeout(timeout);
  }, [query]);

  /* ===============================
     UI
  =============================== */

  return (
    <div className="min-h-screen bg-[#F5EFEA] px-6 py-10">
      <div className="max-w-5xl mx-auto space-y-8">

        {/* ================= Header ================= */}
        <div>
          <h2 className="text-xl text-gray-900">Settings</h2>
          <p className="text-sm text-gray-500">
            Manage page configuration
          </p>
        </div>

        {/* ================= Page Information ================= */}
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
          <h3 className="text-sm font-semibold text-gray-700 mb-6">
            Page Information
          </h3>

          <div className="space-y-5">

            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-2">
                Page Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-1 focus:ring-[#8B1E1E]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-2">
                Tagline
              </label>
              <textarea
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm resize-none outline-none focus:ring-1 focus:ring-[#8B1E1E]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-2">
                Website
              </label>
              <input
                type="text"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-1 focus:ring-[#8B1E1E]"
              />
            </div>

            <button
              onClick={handleSave}
              disabled={loading}
              className="bg-[#8B1E1E] text-white px-6 py-3 rounded-xl text-sm font-medium shadow-sm hover:bg-[#6D0E0E] transition-colors disabled:opacity-50"
            >
              {loading ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </div>

        {/* ================= Page Roles ================= */}
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-sm font-semibold text-gray-700">
              Page Roles
            </h3>

            {/* FIXED: Open modal only */}
            <button
              onClick={() => setShowModal(true)}
              className="text-xs text-[#8B1E1E] border border-[#8B1E1E]/30 bg-[#FFF5F5] px-4 py-2 rounded-lg font-medium hover:bg-[#FFE0E0] transition-colors flex items-center gap-1"
            >
              <Plus className="w-3 h-3" /> Add Admin
            </button>
          </div>

          {/* ================= Members List ================= */}
         {org.members?.map((member: any) => (
  <div
    key={member.id}
    className="flex items-center justify-between p-4 border border-gray-100 rounded-xl hover:bg-gray-50 transition mb-4"
  >
    {/* ===== Left Side ===== */}
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 bg-[#8B1E1E] rounded-full flex items-center justify-center text-white text-xs font-medium">
        {member.profiles?.display_name?.[0]?.toUpperCase() ?? '?'}
      </div>

      <div>
        <h4 className="text-sm font-semibold text-gray-900">
          {member.profiles?.display_name ?? 'Unknown'}
        </h4>

        {/* Role Text */}
        <p className="text-xs text-gray-400">
          {member.role === 'owner'
            ? 'Owner'
            : member.accepted_at
            ? 'Admin'
            : 'Pending Invite'}
        </p>
      </div>
    </div>

    {/* ===== Right Side ===== */}
    <div className="flex items-center gap-3">

      {/* Role Badge */}
      <span className="text-xs bg-[#FFF5F5] text-[#8B1E1E] px-3 py-1 rounded-full font-medium">
        {member.role === 'owner'
          ? 'Owner'
          : member.accepted_at
          ? 'Admin'
          : 'Pending'}
      </span>

      {/* Remove Button (not for owner) */}
      {member.role !== 'owner' && (
        <button
          onClick={async () => {
            const confirmed = confirm(
              member.accepted_at
                ? 'Remove this admin?'
                : 'Cancel this invitation?'
            );

            if (!confirmed) return;

            try {
              await removeAdminFromOrg(org.id, member.user_id);
              router.refresh();
            } catch (err: any) {
              alert(err.message);
            }
          }}
          className="p-1 rounded hover:bg-red-50 transition"
        >
          <Trash2 className="w-4 h-4 text-gray-400 hover:text-red-500 cursor-pointer" />
        </button>
      )}
    </div>
  </div>
))}
        </div>

        {/* ================= Modal ================= */}
        {showModal && (
          <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
            <div className="bg-white w-96 p-6 rounded-xl space-y-4">

              <h3 className="text-sm font-semibold">Add Admin</h3>

              <input
                type="text"
                placeholder="Search user..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full border rounded px-3 py-2 text-sm"
              />

              <div className="max-h-40 overflow-y-auto space-y-2">
                {results.map((user) => (
                  <div
                    key={user.id}
                    className="flex justify-between items-center p-2 hover:bg-gray-100 rounded"
                  >
                    <div>
                      <p className="text-sm">{user.display_name}</p>
                      <p className="text-xs text-gray-400">{user.email}</p>
                    </div>

                    <button
                      disabled={addingUserId === user.id}
                      onClick={async () => {
                        try {
                          setAddingUserId(user.id);
                          await addAdminToOrg(org.id, user.id);
                          setShowModal(false);
                          setQuery('');
                          router.refresh();
                        } catch (err: any) {
                          alert(err.message);
                        } finally {
                          setAddingUserId(null);
                        }
                      }}
                      className="text-xs bg-[#8B1E1E] text-white px-3 py-1 rounded"
                    >
                      {addingUserId === user.id ? 'Adding...' : 'Add'}
                    </button>
                  </div>
                ))}
              </div>
 
              <button
                onClick={() => setShowModal(false)}
                className="text-xs text-gray-500"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* ================= Danger Zone ================= */}
        <div className="border border-red-300 bg-red-50 rounded-2xl p-8">
          <div className="flex items-start gap-4">
            <AlertTriangle className="w-5 h-5 text-red-600 mt-1" />
            <div>
              <h3 className="text-sm font-semibold text-red-600 mb-2">
                Danger Zone
              </h3>
              <p className="text-xs text-gray-600 mb-6">
                Once you delete this page, all data will be permanently removed.
              </p>

              <button className="bg-red-600 text-white px-6 py-2.5 rounded-xl text-sm font-medium hover:bg-red-700 transition">
                Delete Page
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}