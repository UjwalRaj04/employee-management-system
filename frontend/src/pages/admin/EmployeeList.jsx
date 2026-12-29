import { useState, useEffect } from "react";
import { Link  } from "react-router-dom";
import api from "../../services/api";

function EmployeeList() {

    //store all employees retrieved from backend
    const [employees, setEmployees] = useState([]);

    //Store search input
    const [search,setSearch]=useState("");

    //Track loading status
    const [loading, setLoading] = useState(true);

    //Track Errors
    const [error, setError] = useState("");

    //Fetch employees when page loads
    useEffect(() => {

        const fetchEmployees = async () => {
            try {

                setLoading(true);
                setError("");

                //Request employees from backend
                const response = await api.get("/employees");

                //Store employee records
                setEmployees(response.data.employees || []);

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

    //Filter employees using the search input
    const filteredEmployees=employees.filter((employee)=>{
        const searchTerm=search.toLowerCase();

        return (
            employee.name?.toLowerCase().includes(searchTerm)
            ||
            employee.email?.toLowerCase().includes(searchTerm)
            ||
            employee.position?.toLowerCase().includes(searchTerm)
        );
    });

    return (
        <div className="min-h-screen bg-slate-700 p-8">

            <div className="mx-auto max-w-6xl">
                <h1 className="text-3xl font-bold text-slate-800">
                    Employee Directory
                </h1>

                <p className="mt-2 text-slate-500">
                    View and manage your organisation's employees.
                </p>

                {/*Employee Count */}
                <div className="mt-8 rounded-xl bg-white p-6 shadow">
                    <p className="text-sm text-slate-500">
                        Total Employees   
                    </p>
                    <h2 className="mt-2 text-3xl font-bold text-slate-800">
                        {employees.length}
                    </h2>
                </div>

                {/*Loading Msg */}
                {loading&&(
                    <p className="mt-6 text-slate-500">
                        Loading Employees....
                    </p>
                )}

                {/*Error Msg */}
                {error&&(
                    <p className="mt-6 text-slate-red-600">
                        {error}
                    </p>
                )}

                {/*Employee table will go here*/}
            </div>
        </div>
    )

}
export default EmployeeList;