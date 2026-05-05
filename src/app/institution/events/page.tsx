"use client";
import Link from "next/link";
import { useState } from "react";
import {
  Plus,
  Eye,
  XCircle,
  Ticket,
  Download,
  ArrowLeft,
  CheckCircle,
  X,
} from "lucide-react";

/* ---------------- TYPES ---------------- */
type View = "events" | "registrations" | "create";

interface EventType {
  id: number;
  title: string;
  date: string;
  interested: number;
  registered: number;
  seats: number;
  price: string;
  status: "Open" | "Closed";
  type: "Ticketed" | "Free";
}

interface Registration {
  id: number;
  name: string;
  email: string;
  phone: string;
  ticket: string;
  payment: "Paid" | "Pending";
  attendance: "Marked" | "Not Marked";
}

export default function EventsPage() {
  const [view, setView] = useState<View>("events");
  const [selectedEvent, setSelectedEvent] = useState<EventType | null>(null);

  /* ---------------- MOCK DATA ---------------- */
  const [events, setEvents] = useState<EventType[]>([
    {
      id: 1,
      title: "Annual Odissi Festival 2026",
      date: "12 March 2026",
      interested: 120,
      registered: 80,
      seats: 120,
      price: "₹500",
      status: "Open",
      type: "Ticketed",
    },
    {
      id: 2,
      title: "Student Showcase Evening",
      date: "20 Feb 2026",
      interested: 85,
      registered: 62,
      seats: 88,
      price: "Free",
      status: "Open",
      type: "Free",
    },
  ]);

  const registrations: Registration[] = [
    {
      id: 1,
      name: "Anjali Verma",
      email: "anjali@email.com",
      phone: "+91 98765 43210",
      ticket: "General",
      payment: "Paid",
      attendance: "Not Marked",
    },
    {
      id: 2,
      name: "Rahul Patel",
      email: "rahul@email.com",
      phone: "+91 98765 43211",
      ticket: "VIP",
      payment: "Paid",
      attendance: "Not Marked",
    },
  ];

  /* ---------------- EVENTS VIEW ---------------- */
  if (view === "events")
    return (
      <div className="bg-[#fbf6f1] min-h-screen p-8">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-semibold">Events</h1>
            <p className="text-sm text-gray-500">
              Manage your events and registrations
            </p>
          </div>

             <Link
  href="/institution/events/create"
  className="flex items-center gap-2 bg-[#8B1E1E] text-white px-4 py-2 rounded-lg shadow"
>
  <Plus size={16} /> Create Events
</Link>
        </div>

        <div className="space-y-6">
          {events.map((event) => (
            <div
              key={event.id}
              className="bg-white rounded-2xl p-6 shadow-sm flex flex-col md:flex-row justify-between gap-6"
            >
              <div>
                <h2 className="font-semibold text-lg mb-2">{event.title}</h2>

                <div className="flex gap-2 mb-4">
                  <span className="bg-yellow-100 text-yellow-700 px-2 py-1 text-xs rounded">
                    {event.type}
                  </span>
                  <span className="bg-green-100 text-green-700 px-2 py-1 text-xs rounded">
                    {event.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm text-gray-500">
                  <div>
                    <p>Date</p>
                    <p className="font-medium text-black">{event.date}</p>
                  </div>
                  <div>
                    <p>Interested</p>
                    <p>{event.interested}</p>
                  </div>
                  <div>
                    <p>Registered</p>
                    <p className="text-red-600">{event.registered}</p>
                  </div>
                  <div>
                    <p>Seats Left</p>
                    <p>{event.seats}</p>
                  </div>
                  <div>
                    <p>Ticket Price</p>
                    <p className="text-green-700 font-medium">{event.price}</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <button
                  onClick={() => {
                    setSelectedEvent(event);
                    setView("registrations");
                  }}
                  className="bg-green-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm"
                >
                  <Eye size={14} /> View Registrations
                </button>

                <button className="bg-yellow-600 text-white px-4 py-2 rounded-lg text-sm flex gap-2 items-center">
                  <Ticket size={14} /> Manage Tickets
                </button>

                <button className="border-red-500 text-red-600 border px-4 py-2 rounded-lg text-sm flex gap-2 items-center">
                  <XCircle size={14} /> Close Event
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );

  /* ---------------- REGISTRATIONS VIEW ---------------- */
  if (view === "registrations" && selectedEvent)
    return (
      <div className="bg-[#fbf6f1] min-h-screen p-8">
        <button
          onClick={() => setView("events")}
          className="flex items-center gap-1 text-gray-500 mb-4"
        >
          <ArrowLeft size={14} /> Back to Events
        </button>

        <div className="flex justify-between mb-4">
          <h2 className="text-xl font-semibold">
            Registrations — {selectedEvent.title}
          </h2>
          <button className="border px-4 py-2 rounded-lg text-sm flex gap-2 items-center bg-white">
            <Download size={14} /> Download Attendee List
          </button>
        </div>

        <div className="bg-white rounded-xl shadow-sm overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="p-4 text-left">Name</th>
                <th>Email / Phone</th>
                <th>Ticket</th>
                <th>Payment</th>
                <th>Attendance</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {registrations.map((r) => (
                <tr key={r.id} className="border-t">
                  <td className="p-4 font-medium">{r.name}</td>
                  <td>
                    {r.email}
                    <br />
                    {r.phone}
                  </td>
                  <td>{r.ticket}</td>
                  <td>
                    <span
                      className={`px-2 py-1 rounded text-xs ${
                        r.payment === "Paid"
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {r.payment}
                    </span>
                  </td>
                  <td>{r.attendance}</td>
                  <td className="flex gap-3">
                    <CheckCircle className="text-green-600 cursor-pointer" />
                    <X className="text-red-600 cursor-pointer" />
                    <Eye className="text-gray-600 cursor-pointer" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );

  /* ---------------- CREATE EVENT VIEW ---------------- */
//   return (
//     <div className="bg-[#fbf6f1] min-h-screen p-8 flex justify-center">
//       <div className="bg-white w-full max-w-4xl p-8 rounded-2xl shadow-sm">
//         <h2 className="text-lg font-semibold mb-4">Create Event</h2>

//         <form className="space-y-4 text-sm">
//           <input
//             className="w-full border p-3 rounded-lg"
//             placeholder="Event Title"
//           />

//           <div className="grid grid-cols-2 gap-4">
//             <input className="border p-3 rounded-lg" placeholder="Event Type" />
//             <input
//               className="border p-3 rounded-lg"
//               placeholder="Seats Available"
//             />
//           </div>

//           <div className="grid grid-cols-2 gap-4">
//             <input className="border p-3 rounded-lg" placeholder="Date" />
//             <input className="border p-3 rounded-lg" placeholder="Location" />
//           </div>

//           <textarea
//             className="w-full border p-3 rounded-lg h-24"
//             placeholder="Description"
//           />

//           <div className="border-2 border-dashed rounded-lg p-8 text-center text-gray-500">
//             Upload Event Poster
//           </div>

//           <div className="flex gap-3 pt-4">
//               <Link
//   href="/institution/events/create"
//   className="flex items-center gap-2 bg-[#8B1E1E] text-white px-4 py-2 rounded-lg shadow"
// >
//   <Plus size={16} /> Create Events
// </Link>
//             <button
//               type="button"
//               onClick={() => setView("events")}
//               className="border px-6 py-2 rounded-lg"
//             >
//               Cancel
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
 }
