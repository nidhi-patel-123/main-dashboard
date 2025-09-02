import React, { useState } from "react";
import {
    UserIcon,
    LockClosedIcon,
    UsersIcon,
} from "@heroicons/react/24/outline";

const AdminLogin = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();

        // reset states
        setError("");
        setSuccess(false);

        // validations
        if (!username) {
            setError("Username field cannot be empty");
            return;
        }
        if (!password) {
            setError("Password field cannot be empty");
            return;
        }

        // dummy authentication
        if (username === "admin" && password === "12345") {
            setSuccess(true);
            alert("✅ Login Successful!");
        } else {
            setError("Wrong Password!!");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center px-4">
            <div className="flex flex-col md:flex-row items-center justify-center w-full max-w-5xl">
                {/* Left Illustration */}
                <div className="hidden md:flex flex-1 items-center justify-center">
                    <div className="relative">
                        <img
                            src="https://img.freepik.com/premium-vector/people-are-learning-together-trending-concept-flat-illustration_720185-1851.jpg?uid=R195395238&ga=GA1.1.1975205788.1747372593&semt=ais_hybrid&w=740&q=80"
                            alt="workspace"
                            className="max-w-x"
                        />
                    </div>
                </div>

                {/* Right Login Card */}
                <div className="w-full md:w-[380px] bg-white rounded-2xl shadow-lg p-8 relative">
                    {/* Header */}
                    <div className="flex items-center space-x-2 mb-6">
                        <UsersIcon className="w-6 h-6 text-blue-600" />
                        <h2 className="text-lg font-semibold text-gray-800">
                            Dashboard Login
                        </h2>
                    </div>

                    {/* Error / Success */}
                    {error && (
                        <p className="text-red-500 text-sm font-semibold mb-2">{error}</p>
                    )}
                    {success && (
                        <p className="text-green-600 text-sm font-semibold mb-2">
                            Login Successful!
                        </p>
                    )}

                    {/* Welcome Text */}
                    <h3 className="text-2xl font-bold text-gray-800">WELCOME BACK</h3>
                    <p className="text-gray-500 mb-6">Give your best report today!</p>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-4">
                        {/* Username */}
                        <div className="relative">
                            <UserIcon className="w-5 h-5 absolute left-3 top-3 text-blue-500" />
                            <input
                                type="text"
                                placeholder="Username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="w-full pl-10 pr-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                            />
                        </div>

                        {/* Password */}
                        <div className="relative">
                            <LockClosedIcon className="w-5 h-5 absolute left-3 top-3 text-blue-500" />
                            <input
                                type="password"
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full pl-10 pr-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                            />
                        </div>

                        {/* Button */}
                        <button
                            type="submit"
                            className="w-full flex justify-center items-center space-x-2 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
                        >
                            <span>➡</span>
                            <span>Login to My Account</span>
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AdminLogin;
