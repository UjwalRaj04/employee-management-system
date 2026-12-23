import { useState, useEffect } from "react";
import api from "../../services/api";
import FormInput from "../../components/forms/FormInput";
function AddEmployee() {

    //Store Employee Details
    const [employee, setEmployee] = useState({
        name: "",
        email: "",
        phone: "",
        position: "",
        location: "",
        joiningDate: "",
        dateOfBirth: ""
    });

    //Positons state
    const [positions, setPositions] = useState([]);

    //Loading State
    const [isSubmitting, setSubmitting] = useState(false);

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

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (!employee.email.includes("@")) {
            alert("Please enter a valid email address.");
            return;
        }
        try {
            //Start Submission
            setSubmitting(true);

            //Send employee details to backend
            const response = await api.post("/employees", employee);

            //Success Message
            alert("Employee created Sucessfully!")

            console.log("Created Employee:", response.data.employee);

            //Clear the form after successfull submission
            setEmployee({
                name: "",
                email: "",
                phone: "",
                location: "",
                position: "",
                dateOfBirth: "",
                joiningDate: ""
            });

        } catch (error) {
            console.error("Employee Creation Failed:", error);
            
            alert(error.response?.data?.message || "Failed to create employee. Please try again.");
        }finally{
            //Stop Submission
            setSubmitting(false)
        };


        console.log("Employee Details:", employee);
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
                        name="name"
                        placeholder="Enter employee name"
                        value={employee.name}
                        onChange={handleChange}
                    />

                    {/*Employee Email*/}
                    <FormInput
                        label="Employee Email"
                        type="email"
                        name="email"
                        placeholder="Enter employee email"
                        value={employee.email}
                        onChange={handleChange}
                    />
                    {/*Employee Phone number */}
                    <FormInput
                        label="Employee Phone Number"
                        type="tel"
                        placeholder="Enter phone number"
                        value={employee.phone}
                        name="phone"
                        onChange={handleChange}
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

                    {/*Location */}
                    <FormInput
                        label="Employee Location"
                        type="text"
                        placeholder="Enter employee Location"
                        name="location"
                        value={employee.location}
                        onChange={handleChange}
                    />

                    {/*Joining Date */}
                    <FormInput
                        label="Joining Date"
                        type="date"
                        name="joiningDate"
                        value={employee.joiningDate}
                        onChange={handleChange}
                    />

                    {/*Date of Birth */}
                    <FormInput
                        label="Date of Birth"
                        type="date"
                        name="dateOfBirth"
                        value={employee.dateOfBirth}
                        onChange={handleChange}
                    />

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="rounded-lg bg-blue-600 px-6 py-3 font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50" >
                        {isSubmitting ? "Creating Employee...":"Add Employeeee"}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AddEmployee;