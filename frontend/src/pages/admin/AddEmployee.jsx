import { useState } from "react";

function AddEmployee() {

    //Store employee name
    const [name, setName] = useState("");

    //Store employee email
    const [email, setEmail] = useState("");

    //Store employee phone
    const [phone, setPhone] = useState("");

    const handleSubmit = (event) => {
        event.preventDefault();

        if (!email.includes("@")) {
            alert("Please enter a valid email address.");
            return;
        }


        console.log("Employee Name:", name);
        console.log("Employee email:", email);
        console.log("Employee Phone Number:", phone);
    };

    return (
        <div className="min-h-screen bg-slate-100 p-8">
            <div className="mx-auto max-w-2xl">
                <h1 className="text-3xl font-bold text-slate-800 mt-2">Add new Employee</h1>
                <p className="mt-2 text-slate-500">Create a new employee record for Shiftmate.</p>

                <form onSubmit={handleSubmit} className="mt-8 space-y-6 rounded-xl bg-white p-8 shadow-lg">
                    {/*Employee Name*/}
                    <div>
                        <label className="mb-2 block font-medium text-slate-700">
                            Employee Name
                        </label>
                        <input
                            type="text"
                            value={name}
                            onChange={(event) => setName(event.target.value)}
                            placeholder="Enter employee name"
                            className="w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-blue-500"
                            required />
                    </div>

                    {/*Employee Email*/}
                    <div>
                        <label className="mb-2 block font-medium text-slate-700">
                            Employee Email
                        </label>
                        <input
                            type="email"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            placeholder="Enter employee email"
                            className="w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-blue-500"
                            required />
                    </div>
                    {/*Employee Phone number */}
                    <div>
                        <label className="mb-2 block font-medium text-slate-700">
                            Employee Phone number
                        </label>
                        <input
                            type="tel"
                            value={phone}
                            onChange={(event) => setPhone(event.target.value)}
                            placeholder="Enter phone number"
                            className="w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-blue-500"
                            required />
                    </div>
                    <button
                        type="submit"
                        className="rounded-lg bg-blue-600 px-6 py-3 font-medium text-white hover:bg-blue-700" >
                        Add Employee
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AddEmployee;