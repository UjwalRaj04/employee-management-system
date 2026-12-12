import { use, useState } from "react";
import {
    Eye,
    EyeOff,
    Mail,
    LockKeyhole,
    ArrowRight,
    CalendarDays,
} from "lucide-react";

import api from "../../services/api";
import { name } from "nodemailer/lib/package-info.js";

function Login() {
    //Store email and password
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    //Control password visibility
    const [showPassword, setShowPassword] = useState(false);

    const [remeberMe, setRememberMe] = useState(false);

    //Loading and error states
    const [isLoading, setIsLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    const [successMessage, setSuccessMessage] = useState("");

    const handleSubmit = (event) => {
        event.preventDefault();

        //clear previous messages
        setErrorMessage("");
        setSuccessMessage("");

        setIsLoading(true);

        try {
            //sebd login details to backend
            const response = await api.post("/auth/login", {
                email: email.trim(),
                password,
            });

            //get token and user info
            const { token, user } = response.data;

            //sotre login info
            const storage = remeberMe ? localStorage : sessionStorage;

            storage.setItem("token", token)
            storage.setItem("user", JSON.stringify(user));

            //display welcome msg
            setSuccessMessage(`Welcome back ${user.name}!`);

            console.log("Login Successfull:", user);

        } catch (error) {

            //backend error msgs
            if(error.response){
                setErrorMessage(error.response.data.message || "Login Failed");
            }else{
                setErrorMessage("Unable to connect to the server. Please try again.");
            }
        } finally{
            //stop loading
            setIsLoading(false);
        };
        console.log({
            email,
            password,
            remeberMe,
        });
        //alert("Login API integration will be added in the next stage.");
    };

    return (
        <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">

            {/*Main Login Container*/}
            <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">

                {/*Shiftmate Branding */}
                <div className="flex flex-col items-center mb-8">
                    <div className="w-14 h-14 bg-blue-600 rounded-xl flex items-center justify-center mb-4">
                        <CalendarDays size={30} className="text-white" />
                    </div>

                    <h1 className="text-3xl font-bold text-slate-900">
                        ShiftMate
                    </h1>

                    <p className="text-slate-500 mt-2 text-sm">
                        Workforce Management System
                    </p>
                </div>

                {/*Welcome Message */}
                <div className="mb-7">

                    <h2 className="text-2xl font-semibold text-slate-800">
                        Welcome Back!
                    </h2>

                    <p className="text-slate-500 mt-2 text-sm">
                        Sign in to access your account.
                    </p>
                </div>

                {/*Login Form*/}
                <form onSubmit={handleSubmit}>
                    <div className="mb-5">
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                            Email Address
                        </label>

                        <div className="relative">
                            <Mail
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />

                            <input
                                type="email"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(event) => setEmail(event.target.value)}
                                required
                                autoComplete="email"
                                className="w-full border border-slate-300 rounded-lg py-3 pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" />
                        </div>
                    </div>
                    {/*password */}
                    <div className="mb-5">
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                            Password
                        </label>

                        <div className="relative">
                            <LockKeyhole
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />

                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter your password"
                                value={password}
                                onChange={(event) => setPassword(event.target.value)}
                                required
                                autoComplete="current-password"
                                className="w-full border border-slate-300 rounded-lg py-3 pl-10 pr-12 text-sm outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" />

                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                                aria-label={showPassword ? "Hide password" : "Show password"}>
                                {showPassword ? (
                                    <EyeOff size={18} />
                                ) : (
                                    <Eye size={18} />
                                )}

                            </button>
                        </div>
                    </div>

                    {/*remember me */}
                    <div className="flex items-center justify-between mb-6">
                        <label className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={remeberMe}
                                onChange={(event) => setRememberMe(event.target.checked)}
                                className="w-4 h-4 accent-blue-600" />

                            Remember me
                        </label>

                        <button
                            type="button"
                            className="text-sm font-medium text-blue-600 hover:text-blue-700">
                            Forgot Password?
                        </button>
                    </div>

                    {/*Sign In button */}
                    <button
                        type="submit"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg flex items-center justify-center gap-2 transition-colors">
                        Sign In
                        <ArrowRight size={18} />
                    </button>
                </form>

                {/*Footer */}
                <div className="mt-8 text-center">
                    <p className="text-xs text-slate-400">
                        Secure Workfoce Management powered by ShiftMate.
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Login;