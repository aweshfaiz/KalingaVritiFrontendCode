import EventCard from "./EventCard";
import PersonCard from "./PersonCard";

export default function RightSidebar() {
  return (
    <div className="space-y-5 w-full lg:w-86 mr-3 ">
      <div className="bg-white p-4 rounded-xl shadow">
        <h3 className="font-semibold mb-3">Trending Events</h3>
        <EventCard name="Nritya Festival 2025" date={""} location={""} />
        <EventCard name="Odissi Maestro Series" date={""} location={""} />
      </div>

      <div className="bg-white p-4 rounded-xl shadow w-full">
        <h3 className="font-semibold mb-3">Connect With</h3>
        <PersonCard name="Priya Sharma" />
        <PersonCard name="Arjun Patel" />
      </div>
    </div>
  );
}
