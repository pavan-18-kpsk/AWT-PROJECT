import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import Alert from "../ui/Alert";
import Spinner from "../ui/Spinner";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const payload = identifier.includes("@")
        ? { email: identifier, password }
        : { username: identifier, password };
      await login(payload);
      navigate(from, { replace: true });
    } catch (err) {
      const data = err.response?.data;
      const msg =
        (typeof data === "string" ? data : data?.message) ||
        (!err.response
          ? "Cannot reach the server. Check your connection or backend CORS/URL settings."
          : "Unable to log in. Please try again.");
      setError(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="animate-fade-in mx-auto flex max-w-md flex-col items-center">
      <div className="mb-6 text-center">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Welcome back</h1>
        <p className="mt-1 text-slate-500">Log in to manage your members.</p>
      </div>

      <div className="card w-full p-7">
        <Alert type="error" message={error} />
        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div>
            <label className="label" htmlFor="identifier">Email or username</label>
            <input
              id="identifier"
              type="text"
              className="input"
              placeholder="you@example.com"
              autoComplete="username"
              required
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
            />
          </div>
          <div>
            <label className="label" htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              className="input"
              placeholder="Enter your password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button type="submit" className="btn-primary w-full" disabled={submitting}>
            {submitting && <Spinner />}
            {submitting ? "Logging in..." : "Log in"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500">
          Don&apos;t have an account?{" "}
          <Link className="font-semibold text-indigo-600 hover:text-indigo-700" to="/register">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;