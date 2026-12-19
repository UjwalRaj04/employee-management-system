import { useState, useEffect } from "react";
import api from "../../services/api";
import FormInput from "../../components/forms/FormInput";
function AddEmployee() {

    //Store Employee Details
    const [employee, setEmployee] = useState({
        name: "",
        email: "",
        phone: "",
        position: ""
    });

    //Positons state
    const [positions, setPositions] = useState([]);

    //Fetch positons
    useEffect(() => {
        const fetchPositions = async () => {
            try {
                const response = await api.get("/positions");
                setPositions(response.data.positions)

                console.log("Positions:", response.data.positions);
            } catch (error) {
                console.error("Failed to fetch positions:", error);
            }
        };
        fetchPositions();
    }, []);

    const handleChange = (event) => {
        const { name, value } = event.target;

        setEmployee({ ...employee, [name]: value });
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        if (!employee.email.includes("@")) {
            alert("Please enter a valid email address.");
            return;
        }


        console.log("Employee Name:", employee);
    };

    return (
        <div className="min-h-screen bg-slate-100 p-8">
            <div className="mx-auto max-w-2xl">
                <h1 className="text-3xl font-bold text-slate-800 mt-2">Add new Employee</h1>
                <p className="mt-2 text-slate-500">Create a new employee record for Shiftmate.</p>

                <form onSubmit={handleSubmit} className="mt-8 space-y-6 rounded-xl bg-white p-8 shadow-lg">
                    {/*Employee Name*/}
                    <FormInput
                        label="Employee Name"
                        type="text"
                        placeholder="Enter employee name"
                        value={employee.name}
                        onChange={(event) => setEmployee({ ...employee, name: event.target.value })}
                    />

                    {/*Employee Email*/}
                    <FormInput
                        label="Employee Email"
                        type="email"
                        placeholder="Enter employee email"
                        value={employee.email}
                        onChange={(event) => setEmployee({ ...employee, email: event.target.value })}
                    />
                    {/*Employee Phone number */}
                    <FormInput
                        label="Employee Phone Number"
                        type="tel"
                        placeholder="Enter phone number"
                        value={employee.phone}
                        onChange={(event) => setEmployee({ ...employee, phone: event.target.value })}
                    />

                    {/*Employee Position Dropdown*/}
                    <div>
                        <label className="mb-2 block font-medium text-slate-700">
                            Employee Position
                        </label>
                        <select
                            name="position"
                            value={employee.position}
                            onChange={handleChange}
                            className="w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-blue-500"
                            required>
                            <option value="">
                                Select Employee position
                            </option>
                            {positions.map((position) => (
                                <option
                                    key={position._id}
                                    value={position.name}>
                                    {position.name}
                                </option>
                            ))}
                        </select>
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