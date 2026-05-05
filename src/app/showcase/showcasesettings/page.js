import Image from "next/image";
export default function SettingsPage() {
  return (
    <div className="w-[1200px] ml-8 mt-6 space-y-6">

      {/* ===== PAGE INFORMATION ===== */}
      <div className="bg-white rounded-2xl shadow p-6">
        <h3 className="font-semibold mb-4">Page Information</h3>

        <div className="space-y-4">
          <div>
            <label className="text-sm text-gray-600">Page Name</label>
            <input
              defaultValue="abc"
              className="w-full mt-1 px-4 py-2 border rounded-lg"
            />
          </div>

          <div>
            <label className="text-sm text-gray-600">Description</label>
            <textarea
              className="w-full mt-1 px-4 py-2 border rounded-lg h-24"
            />
          </div>

          <div>
            <label className="text-sm text-gray-600">Website</label>
            <input
              defaultValue="www.nrityautsav.org"
              className="w-full mt-1 px-4 py-2 border rounded-lg"
            />
          </div>

          {/* Page Logo */}
          <div>
            <label className="text-sm text-gray-600">Page Logo</label>
            <div className="mt-2 border-2 border-dashed rounded-xl p-6 text-center text-sm text-gray-500">
             upload new logo
    <input
      type="file"
      accept="image/png, image/jpeg"
      className="hidden"
    />    
              <p className="text-xs mt-1">PNG, JPG up to 5MB</p>
            </div>
          </div>

          {/* Banner */}
          <div>
            <label className="text-sm text-gray-600">Banner Image</label>
            <div className="mt-2 border-2 border-dashed rounded-xl p-6 text-center text-sm text-gray-500">
upload new banner
    <input
      type="file"
      accept="image/png, image/jpeg"
      className="hidden"
    />              <p className="text-xs mt-1">Recommended size: 1200 × 300px</p>
            </div>
          </div>

          <button className="mt-2 bg-linear-to-b from-[#C62828] to-[#5D0E0E] text-white px-4 py-2 rounded-lg text-sm">
            Save Changes
          </button>
        </div>
      </div>

      {/* ===== PAGE ROLES ===== */}
      <div className="bg-white rounded-2xl shadow p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-semibold">Page Roles</h3>
          <button className="text-sm border px-3 py-1 rounded-lg text-red-600">
            + Add Admin
          </button>
        </div>

        <div className="space-y-3">
          {[
            {
              name: "Deepak Patnaik",
              email: "deepak@nrityautsav.org",
              role: "Owner",
              initials: "DP",
            },
            {
              name: "Anjali Mishra",
              email: "anjali@nrityautsav.org",
              role: "Admin",
              initials: "AM",
            },
          ].map((u, i) => (
            <div
              key={i}
              className="flex items-center justify-between p-3 rounded-xl bg-gray-50"
            >
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-full bg-red-800 text-white flex items-center justify-center text-xs font-semibold">
                  {u.initials}
                </div>
                <div>
                  <p className="text-sm font-medium">{u.name}</p>
                  <p className="text-xs text-gray-500">{u.email}</p>
                </div>
              </div>

              <span className="text-xs px-3 py-1 rounded-full bg-red-100 text-red-700">
                {u.role}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ===== NOTIFICATIONS ===== */}
      <div className="bg-white rounded-2xl shadow p-6">
        <h3 className="font-semibold mb-4">Notifications</h3>

        <div className="space-y-3 text-sm text-gray-700">
          <label className="flex items-center gap-2">
            <input type="checkbox" defaultChecked />
            Messages
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" defaultChecked />
            Comments
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" />
            Follows
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" />
            Mentions
          </label>
        </div>
      </div>

      {/* ===== PRIVACY ===== */}
      <div className="bg-white rounded-2xl shadow p-6">
        <h3 className="font-semibold mb-4">Privacy & Visibility</h3>

        <div className="space-y-4">
          <div>
            <label className="text-sm text-gray-600">Page Visibility</label>
            <select className="w-full mt-1 px-4 py-2 border rounded-lg">
              <option>Public</option>
              <option>Private</option>
            </select>
          </div>

          <div>
            <label className="text-sm text-gray-600">
              Who can send messages
            </label>
            <select className="w-full mt-1 px-4 py-2 border rounded-lg">
              <option>Anyone</option>
              <option>Followers only</option>
            </select>
          </div>
        </div>
      </div>

      {/* ===== DANGER ZONE ===== */}
      <div className="border border-red-300 bg-white  rounded-2xl p-6">
        <div className="flex gap-1"> 
        <img src="/images/showcasesidebar-svgs/settings-images/danger.png" className="inline mr-2 pb-3" alt="Delete Page" />
        <h3 className="font-semibold text-red-700 mb-2">Danger Zone</h3>
        </div>
        <p className="text-sm text-gray-600 mb-4">
          Once you delete this page, there is no going back. All posts, followers, and page data will be permanently removed. This action cannot be undone.
        </p>
        <button className="bg-linear-to-b from-[#C62828] to-[#5D0E0E] text-white px-4 py-2 rounded-lg text-sm">
            Delete Page
        </button>
      </div>
    </div>
  );
}
