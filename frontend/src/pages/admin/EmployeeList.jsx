import { useState, useEffect } from "react";
import api from "../../services/api";

function EmployeeList() {

    //store all employees retrieved from backend
    const [employees, setEmployees] = useState([]);

    //Track loading status
    const [loading, setLoading] = useState(true);

    //Track Errors
    const [error, setError] = useState("");

    //Fetch employees when page loads
    useEffect(() => {

        const fetchEmployees = async () => {
            try {

                setLoading(true);

                //Request employees from backend
                const response = await api.get("/employees");

                //Store employee records
                setEmployees(response.data.employees);

                console.log("Employees:".response.data.employees);
            } catch (error) {

                console.error("Failed to fetch employees:", error);
                setError(error.response?.data?.message || "Failed to load employees.");
            } finally {
                setLoading(false)
            }
        };
        fetchEmployees();
    }, []);

    return (
        <div className="min-h-screen bg-slate-700 p-8">

            <div className="mx-auto max-w-6xl">
                <h1 className="text-3xl font-bold text-slate-800">
                    Employee Directory
                </h1>
            </div>
        </div>
    )

}