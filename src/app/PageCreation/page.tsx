import PageTypeCard from "./components/PageTypeCard";
import {
  Building2,
  School,
  UserSquare2,
  ShieldCheck,
  Users,
  CalendarDays,
  MessageSquare,
  TrendingUp,
} from "lucide-react";

export default function PageCreationHome() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#fdfaf6] to-[#f7efe7] px-6 py-24">

      <div className="max-w-6xl mx-auto text-center">

        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-red-50 border border-red-200 text-red-600 text-xs px-4 py-1.5 rounded-full mb-6 shadow-sm">
          <span className="w-2 h-2 bg-red-500 rounded-full"></span>
          Build Your Presence
        </div>

        {/* Heading */}
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight">
          Create your Business Page
        </h1>
        <p className="text-gray-500 mt-3 text-sm md:text-base">
          Choose the type of page you want to create
        </p>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-10 mt-16">
          <PageTypeCard
            icon={<UserSquare2 />}
            title="Showcase Page"
            desc="Highlight your individual artistry and performances"
            color="red"
            link="/PageCreation/showcasePage"
          />
          <PageTypeCard
            icon={<School />}
            title="Institution / Academy"
            desc="Represent your dance school or cultural institution"
            color="green"
            link="/PageCreation/institutePage"
          />
          <PageTypeCard
            icon={<Building2 />}
            title="Company Page"
            desc="Create a presence for your organization or business"
            color="orange"
            link="/PageCreation/organisationPage"
          />
        </div>

        <p className="text-gray-500 text-sm mt-12">
          You can create multiple pages for different purposes
        </p>

        {/* WHY SECTION */}
        <div className="mt-28 max-w-4xl mx-auto text-left">
          <h2 className="text-3xl font-semibold text-center text-gray-900">
            Why create a Company Page?
          </h2>

          <p className="text-gray-500 text-center mt-4 max-w-2xl mx-auto text-sm leading-relaxed">
            A company page helps you represent your organization professionally and connect with the Odissi dance ecosystem.
          </p>

          <div className="mt-16 space-y-14">

            {[
              {
                icon: <ShieldCheck size={18} />,
                title: "Build a trusted presence",
                desc: "Create a verified space for your organization that dancers, gurus, and institutions can recognize and trust.",
              },
              {
                icon: <Users size={18} />,
                title: "Connect with the right people",
                desc: "Reach Odissi dancers, teachers, and collaborators directly—without relying on informal networks.",
              },
              {
                icon: <CalendarDays size={18} />,
                title: "Promote events and opportunities",
                desc: "Share performances, workshops, auditions, and announcements in one dedicated place.",
              },
              {
                icon: <MessageSquare size={18} />,
                title: "Communicate as an organization",
                desc: "Send messages, post updates, and collaborate on behalf of your company—not from a personal account.",
              },
              {
                icon: <TrendingUp size={18} />,
                title: "Grow visibility within the community",
                desc: "Get discovered by artists and institutions looking for genuine cultural opportunities.",
              },
            ].map((item, i) => (
              <div key={i} className="flex gap-6 items-start">
                <div className="min-w-[42px] h-10 flex items-center justify-center rounded-lg border border-gray-200 text-gray-500 bg-white shadow-sm">
                  {item.icon}
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">{item.title}</h4>
                  <p className="text-gray-500 text-sm mt-1 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p className="text-center text-gray-400 text-sm mt-16">
            Creating a company page helps your organization stay visible, credible, and connected.
          </p>
        </div>

      </div>
    </div>
  );
}
