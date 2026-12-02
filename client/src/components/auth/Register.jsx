import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import Alert from "../ui/Alert";
import Spinner from "../ui/Spinner";

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ fullname: "", username: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await register(form);
      navigate("/login", { replace: true });
    } catch (err) {
      const data = err.response?.data;
      const msg =
        (typeof data === "string" ? data : data?.message) ||
        (!err.response
          ? "Cannot reach the server. Check your connection or backend CORS/URL settings."
          : "Unable to register. Please try again.");
      setError(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="animate-fade-in mx-auto flex max-w-md flex-col items-center">
      <div className="mb-6 text-center">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Create your account</h1>
        <p className="mt-1 text-slate-500">Start managing members in minutes.</p>
      </div>

      <div className="card w-full p-7">
        <Alert type="error" message={error} />
        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div>
            <label className="label" htmlFor="fullname">Full name</label>
            <input id="fullname" name="fullname" className="input" placeholder="Jane Doe" required value={form.fullname} onChange={handleChange} />
          </div>
          <div>
            <label className="label" htmlFor="username">Username</label>
            <input id="username" name="username" className="input" placeholder="jane_doe" required value={form.username} onChange={handleChange} />
          </div>
          <div>
            <label className="label" htmlFor="email">Email address</label>
            <input id="email" name="email" type="email" className="input" placeholder="you@example.com" required value={form.email} onChange={handleChange} />
          </div>
          <div>
            <label className="label" htmlFor="password">Password</label>
            <input id="password" name="password" type="password" className="input" placeholder="At least 6 characters" required value={form.password} onChange={handleChange} />
          </div>
          <button type="submit" className="btn-primary w-full" disabled={submitting}>
            {submitting && <Spinner />}
            {submitting ? "Creating account..." : "Register"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500">
          Already have an account?{" "}
          <Link className="font-semibold text-indigo-600 hover:text-indigo-700" to="/login">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;