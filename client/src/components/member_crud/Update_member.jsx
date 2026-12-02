import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../../api/api";
import Alert from "../ui/Alert";
import Spinner from "../ui/Spinner";

const Update_member = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: "", email: "", age: "", role: "" });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError("");
      try {
        const { data } = await api.get("/members");
        const list = Array.isArray(data.message) ? data.message : [];
        const member = list.find((m) => m._id === id);
        if (!member) {
          setError("Member not found.");
        } else {
          setForm({ name: member.name, email: member.email, age: member.age, role: member.role });
        }
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load member.");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await api.put(`/members/${id}`, { ...form, age: Number(form.age) });
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update member.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="animate-fade-in mx-auto max-w-2xl">
      <div className="mb-6">
        <Link to="/" className="text-sm text-slate-500 hover:text-slate-800">&larr; Back to members</Link>
        <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">Update Member</h1>
        <p className="text-slate-500">Edit the member&apos;s details below.</p>
      </div>

      <div className="card p-7">
        <Alert type="error" message={error} />
        {loading ? (
          <div className="flex items-center justify-center gap-3 py-12 text-indigo-600">
            <Spinner size="h-6 w-6" />
            <span className="text-sm font-medium">Loading member...</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="label" htmlFor="name">Full name</label>
              <input id="name" name="name" className="input" required value={form.name} onChange={handleChange} />
            </div>
            <div className="sm:col-span-2">
              <label className="label" htmlFor="email">Email address</label>
              <input id="email" name="email" type="email" className="input" required value={form.email} onChange={handleChange} />
            </div>
            <div>
              <label className="label" htmlFor="age">Age</label>
              <input id="age" name="age" type="number" min="1" className="input" required value={form.age} onChange={handleChange} />
            </div>
            <div>
              <label className="label" htmlFor="role">Role</label>
              <input id="role" name="role" className="input" required value={form.role} onChange={handleChange} />
            </div>
            <div className="flex items-center justify-end gap-3 sm:col-span-2">
              <Link to="/" className="btn-secondary">Cancel</Link>
              <button type="submit" className="btn-primary" disabled={submitting}>
                {submitting && <Spinner />}
                {submitting ? "Updating..." : "Update member"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default Update_member;