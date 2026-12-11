import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { getAdminUsers } from "../services/adminService";

function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const data = await getAdminUsers();
        setUsers(data.users || []);
      } catch (error) {
        console.error("Admin fetch error:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const totalAlerts = users.reduce((sum, u) => sum + (u.alertsCount || 0), 0);
  const totalContacts = users.reduce(
    (sum, u) => sum + (u.contactsCount || 0),
    0,
  );

  return (
    <div className="min-h-screen bg-[#0a0512] text-[#f1e9ff]">
      <Navbar />

      <div className="mx-auto max-w-[1400px] p-4 sm:p-6 lg:p-8">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-pink-400">
          Admin Control Panel
        </p>
        <h1 className="mt-1 text-3xl font-bold text-white">
          Users & Safety{" "}
          <span className="bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
            Tracker
          </span>
        </h1>

        {/* Summary Cards */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-2xl border border-white/10 bg-[#160a24]/70 p-5">
            <p className="text-xs uppercase tracking-wider text-gray-400">
              Total Users
            </p>
            <p className="mt-2 text-3xl font-bold text-cyan-300">
              {users.length}
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#160a24]/70 p-5">
            <p className="text-xs uppercase tracking-wider text-gray-400">
              Emergency Contacts
            </p>
            <p className="mt-2 text-3xl font-bold text-purple-300">
              {totalContacts}
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#160a24]/70 p-5">
            <p className="text-xs uppercase tracking-wider text-gray-400">
              Total SOS Alerts
            </p>
            <p className="mt-2 text-3xl font-bold text-pink-400">
              {totalAlerts}
            </p>
          </div>
        </div>

        {/* Users Table */}
        <div className="mt-8 overflow-x-auto rounded-2xl border border-white/10 bg-[#160a24]/70">
          {loading ? (
            <p className="p-6 text-center text-gray-400">
              Loading users data...
            </p>
          ) : users.length === 0 ? (
            <p className="p-6 text-center text-gray-400">
              No users registered yet.
            </p>
          ) : (
            <table className="w-full text-left text-sm">
              <thead className="border-b border-white/10 bg-white/[0.03] text-xs uppercase text-gray-400">
                <tr>
                  <th className="px-5 py-4">Name</th>
                  <th className="px-5 py-4">Email</th>
                  <th className="px-5 py-4">Contacts</th>
                  <th className="px-5 py-4">Alerts</th>
                  <th className="px-5 py-4">Last Location</th>
                  <th className="px-5 py-4">Joined</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {users.map((u) => (
                  <tr key={u._id} className="hover:bg-white/[0.02]">
                    <td className="px-5 py-4 font-semibold text-white">
                      {u.name}
                    </td>
                    <td className="px-5 py-4 text-gray-300">{u.email}</td>
                    <td className="px-5 py-4 text-purple-300">
                      {u.contactsCount}
                    </td>
                    <td className="px-5 py-4 text-pink-300">{u.alertsCount}</td>
                    <td className="px-5 py-4 text-cyan-300">
                      {u.lastLocation
                        ? `${u.lastLocation.latitude?.toFixed(4)}, ${u.lastLocation.longitude?.toFixed(4)}`
                        : "No location"}
                    </td>
                    <td className="px-5 py-4 text-gray-400">
                      {new Date(u.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
