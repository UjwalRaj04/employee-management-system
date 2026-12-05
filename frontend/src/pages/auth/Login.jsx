import { useState } from "react";
import {
    Eye,
    EyeOff,
    Mail,
    LockKeyHole,
    ArrowRight,
    CalendarDays,
} from 'lucide-react';

function Login() {

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const [showPassword, setShowPassword] = useState(false);

    const [remeberMe, setRememberMe] = useState(false);

    const handleSubmit = (event) => {
        event.preventDefault();

        console.log({
            email,
            password,
            remeberMe,
        });
        alert("Login API integration will be added in the next stage.");
    };

    return (
        <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
            
            {/*Main Login Container*/}
            <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">

                {/*Shiftmate Branding */}
                <div className="flex flex-col items-center mb-8">
                    <div className="w-14 h-14 bg-blue-600 rounded-xl flex items-center justify-center mb-4">
                        <CalendarDays size={30} className="text-white"/>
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
                    
                </form>
            </div>
        </div>
    )
}