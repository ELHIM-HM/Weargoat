import React, { useState } from "react";
import Spinner from "../Pages/GeneralComponents/Spinner";
import { Helmet } from "react-helmet"; 
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { loginSuccess } from "./api/auth/authSlice.js";
import { useLoginMutation } from "./api/auth/authApiSlice.js";
import ShowAllert from "./showAllert.jsx";

function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [login, { isLoading }] = useLoginMutation();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const adminData = await login({ email, password }).unwrap(); // unwrap to allow try/catch
      dispatch(loginSuccess({ ...adminData }));
      navigate("/admin/dashboard");
    } catch (error) {
      setError(
        error.data?.errors?.[0]?.msg || "Login failed. Please try again."
      );
    }
  };

  return (
    <>
      <Helmet>
        <title>Admin Login | WearGoat</title>
        <link rel="icon" href="/assets/brand.png" type="image/png" />
        <meta
          name="description"
          content="Admin login for WearGoat's dashboard."
        />
        <meta name="robots" content="noindex, nofollow" />
        <link rel="canonical" href="https://www.weargoat.store/admin/login" />
      </Helmet>
      <div className="flex items-center justify-center h-screen bg-gray-100" style={{ direction: "ltr" }}>
        <div className="w-full max-w-xs md:max-w-md p-8 bg-white shadow-md rounded">
          <h2 className="text-2xl font-bold mb-6">Admin Login</h2>
          {error && <ShowAllert status="err" message={error} />}

          <form onSubmit={handleSubmit} aria-label="Admin login form">
            <div className="mb-4">
              <label htmlFor="email" className="block text-gray-700">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded"
                aria-required="true"
                aria-label="Admin email input"
                required
              />
            </div>
            <div className="mb-4">
              <label htmlFor="password" className="block text-gray-700">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded"
                aria-required="true"
                aria-label="Admin password input"
                required
              />
            </div>
            {isLoading ? (
              <Spinner />
            ) : (
              <button
                type="submit"
                className="w-full py-2 bg-black transition-all duration-[0.9s] md:hover:bg-white md:hover:text-black border-[1px] border-black text-white rounded"
                aria-busy={isLoading ? "true" : "false"}
                aria-live="polite"
              >
                Login
              </button>
            )}
          </form>
        </div>
      </div>
    </>
  );
}

export default AdminLogin;
