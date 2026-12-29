import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../../services/api";
function EmployeeDetails() {
    //Get Employee ID from the URL
    const { id } = useParams();

    //Store employee info
    const [employee, setEmployee] = useState(null);

    //Loading and error states
    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    //Fetch employee details when the page loads
    useEffect(() => {
        const fetchEmployee = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await api.get(`/employees/${id}`);
                setEmployee(response.data.employee);

                console.log("Employee Details:", response.data.employee);
            } catch (error) {
                console.error("Failed to fetch employee:", error);

                setError(error.response?.data?.message || "Failed to Load employee details.");
            } finally {
                setLoading(false);
            }
        };
        fetchEmployee();
    }, [id]);

    //Format dates for display
    const formatDate = (date) => {
        if (!date) return "Not provided";

        return new
            Date(date).toLocaleDateString("en-GB");
    };

    //Loading screen
    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-100">
                <p className="text-slate-500">
                    Loading employee details..
                </p>
            </div>
        );
    }

    //Error Screen
    if(error){
        return(
            <div className="min-h-screen bg-slate-100 p-8">
                <div className="mx-auto max-w-4xl">
                    <p className="rounded-lg bg-red-100 p-4 text-red-700">
                        {error}
                    </p>

                    <Link
                        to="/admin/employees"
                        className="mt-6 inline-block text-blue-600 hover:underline">
                            -- Back to Employees
                        </Link>
                </div>
            </div>
        )
    }
}
export default EmployeeDetails;