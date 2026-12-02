import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/api";
import Alert from "../ui/Alert";
import Spinner from "../ui/Spinner";

const List_members = () => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  const loadMembers = async () => {
    setLoading(true);
    setError("");
    try {
      const { data } = await api.get("/members");
      setMembers(Array.isArray(data.message) ? data.message : []);
    } catch (err) {
      if (err.response?.status === 404) {
        setMembers([]);
      } else {
        setError(err.response?.data?.message || "Failed to load members.");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMembers();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this member? This action cannot be undone.")) return;
    setDeletingId(id);
    setError("");
    try {
      await api.delete(`/members/${id}`);
      setMembers((prev) => prev.filter((m) => m._id !== id));
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete member.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="animate-fade-in">
      <div className="mb-6 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">Members</h1>
          <p className="text-slate-500">A complete directory of your team members.</p>
        </div>
        <Link className="btn-primary" to="/Add_member">
          <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" stroke="currentColor" strokeWidth="2.5">
            <path d="M12 5v14M5 12h14" strokeLinecap="round" />
          </svg>
          Add Member
        </Link>
      </div>

      <Alert type="error" message={error} />

      <div className="card mt-4 overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center gap-3 py-16 text-indigo-600">
            <Spinner size="h-6 w-6" />
            <span className="text-sm font-medium">Loading members...</span>
          </div>
        ) : members.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-3 py-16 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-400">
              <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7" stroke="currentColor" strokeWidth="1.8">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" strokeLinecap="round" />
                <circle cx="9" cy="7" r="4" />
              </svg>
            </span>
            <p className="text-slate-500">No members yet. Add your first member to get started.</p>
            <Link className="btn-primary mt-1" to="/Add_member">Add Member</Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-5 py-3 font-semibold">Name</th>
                  <th className="px-5 py-3 font-semibold">Email</th>
                  <th className="px-5 py-3 font-semibold">Age</th>
                  <th className="px-5 py-3 font-semibold">Role</th>
                  <th className="px-5 py-3 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {members.map((m) => (
                  <tr key={m._id} className="transition-colors hover:bg-slate-50">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700">
                          {m.name?.[0]?.toUpperCase()}
                        </span>
                        <span className="font-semibold text-slate-800">{m.name}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3 text-slate-600">{m.email}</td>
                    <td className="px-5 py-3 text-slate-600">{m.age}</td>
                    <td className="px-5 py-3">
                      <span className="badge bg-violet-50 text-violet-700">{m.role}</span>
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex items-center justify-end gap-2">
                        <Link to={`/Update_member/${m._id}`} className="btn-secondary !px-3 !py-1.5 text-xs">
                          Edit
                        </Link>
                        <button
                          onClick={() => handleDelete(m._id)}
                          disabled={deletingId === m._id}
                          className="btn-danger !px-3 !py-1.5 text-xs"
                        >
                          {deletingId === m._id ? "Deleting..." : "Delete"}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default List_members;