import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../api/api";
import Alert from "../ui/Alert";
import Spinner from "../ui/Spinner";

const emptyForm = { name: "", email: "", age: "", role: "" };

const Add_member = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await api.post("/members", { ...form, age: Number(form.age) });
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add member.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="animate-fade-in mx-auto max-w-2xl">
      <div className="mb-6">
        <Link to="/" className="text-sm text-slate-500 hover:text-slate-800">&larr; Back to members</Link>
        <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">Add Member</h1>
        <p className="text-slate-500">Fill in the details to create a new member.</p>
      </div>

      <div className="card p-7">
        <Alert type="error" message={error} />
        <form onSubmit={handleSubmit} className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="label" htmlFor="name">Full name</label>
            <input id="name" name="name" className="input" placeholder="Jane Doe" required value={form.name} onChange={handleChange} />
          </div>
          <div className="sm:col-span-2">
            <label className="label" htmlFor="email">Email address</label>
            <input id="email" name="email" type="email" className="input" placeholder="jane@example.com" required value={form.email} onChange={handleChange} />
          </div>
          <div>
            <label className="label" htmlFor="age">Age</label>
            <input id="age" name="age" type="number" min="1" className="input" placeholder="30" required value={form.age} onChange={handleChange} />
          </div>
          <div>
            <label className="label" htmlFor="role">Role</label>
            <input id="role" name="role" className="input" placeholder="Software Engineer" required value={form.role} onChange={handleChange} />
          </div>
          <div className="flex items-center justify-end gap-3 sm:col-span-2">
            <Link to="/" className="btn-secondary">Cancel</Link>
            <button type="submit" className="btn-primary" disabled={submitting}>
              {submitting && <Spinner />}
              {submitting ? "Saving..." : "Save member"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Add_member;