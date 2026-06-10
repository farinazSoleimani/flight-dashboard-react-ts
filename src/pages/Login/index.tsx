import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { loginRequest } from "../../api/auth";
import { useAppDispatch } from "../../hooks/useAppDispatch";
import { loginSuccess } from "../../features/auth/authSlice";

import ErrorModal from "../../components/ErrorModal";

export default function LoginPage() {
  const navigate = useNavigate();

  const dispatch = useAppDispatch();

  const [username, setUsername] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const handleLogin = async () => {
    if (!username || !password) {
      setError(
        "Please enter username and password"
      );
      return;
    }

    try {
      setLoading(true);

      const response =
        await loginRequest(
          username,
          password
        );

      if (
        response.result === "success"
      ) {
        localStorage.setItem(
          "token",
          response.token
        );

        dispatch(
          loginSuccess(response.token)
        );

        navigate("/dashboard");
      } else {
        setError(
          "Wrong username or password"
        );
      }
    } catch (error) {
      console.error(error);
      setError(
        "Login failed. Please try again."
      );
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
                onChange={(e) =>
                  setUsername(
                    e.target.value
                  )
                }
                placeholder="admin"
                className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block mb-2 text-sm font-medium text-slate-700">
                Password
              </label>

              <input
                type="password"
                value={password}
                onChange={(e) =>
                  setPassword(
                    e.target.value
                  )
                }
                placeholder="******"
                className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <button
              onClick={handleLogin}
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg transition font-medium disabled:opacity-60"
            >
              {loading
                ? "Loading..."
                : "Login"}
            </button>

            <div className="bg-slate-50 border rounded-lg p-3 text-sm text-slate-600">
              <p>
                Demo Credentials
              </p>

              <p>
                Username:
                <span className="font-semibold ml-1">
                  admin
                </span>
              </p>

              <p>
                Password:
                <span className="font-semibold ml-1">
                  123456
                </span>
              </p>
            </div>

          </div>
        </div>
      </div>

      <ErrorModal
        open={!!error}
        message={error}
        onClose={() =>
          setError("")
        }
      />
    </>
  );
}