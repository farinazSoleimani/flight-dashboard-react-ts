
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { loginRequest } from "../../api/auth";
import { useAppDispatch } from "../../hooks/useAppDispatch";
import { loginSuccess } from "../../features/auth/authSlice";

import ErrorModal from "../../components/ErrorModal";
import eyeIcon from "../../assets/images/eye.svg";
import eyeOffIcon from "../../assets/images/eye-off.svg";

export default function LoginPage() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    if (!username || !password) {
      setError("Please enter username and password");
      return;
    }

    try {
      setLoading(true);

      const response = await loginRequest(username, password);

      if (response.result === "success") {
        localStorage.setItem("token", response.token);
        dispatch(loginSuccess(response.token));
        navigate("/dashboard");
      } else {
        setError("Wrong username or password");
      }
    } catch (error) {
      console.error(error);
      setError("Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-slate-800">
              Login
            </h1>

            <p className="text-slate-500 mt-2">
              Sign in to continue
            </p>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block mb-2 text-sm font-medium text-slate-700">
                Username
              </label>

              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="admin"
                autoComplete="username"
                className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block mb-2 text-sm font-medium text-slate-700">
                Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="******"
                  autoComplete="current-password"
                  className="w-full border border-slate-300 rounded-lg pl-4 pr-12 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute inset-y-0 right-3 flex items-center justify-center"
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                  aria-pressed={showPassword}
                >
                  <img
                    src={showPassword ? eyeOffIcon : eyeIcon}
                    alt=""
                    className="w-5 h-5"
                  />
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={handleLogin}
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg transition font-medium disabled:opacity-60"
            >
              {loading ? "Loading..." : "Login"}
            </button>
          </div>
        </div>
      </div>

      <ErrorModal
        open={!!error}
        message={error}
        onClose={() => setError("")}
      />
    </>
  );
}
