import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";

function EmployeeList() {

    //store all employees retrieved from backend
    const [employees, setEmployees] = useState([]);

    //Store search input
    const [search, setSearch] = useState("");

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

                console.log("Employees:",response.data.employees);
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
    const filteredEmployees = employees.filter((employee) => {
        const searchTerm = search.toLowerCase();

        return (
            employee.name?.toLowerCase().includes(searchTerm)
            ||
            employee.email?.toLowerCase().includes(searchTerm)
            ||
            employee.position?.toLowerCase().includes(searchTerm)
        );
    });

    return (
        <div className="min-h-screen bg-slate-100 p-8">

            <div className="mx-auto max-w-7xl">
                {/*Page Heading */}
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-800">
                            Employee Directory
                        </h1>

                        <p className="mt-2 text-slate-500">
                            View and manage your organisation's employees.
                        </p>
                    </div>
                    {/*Add Employee Button */}
                    <Link to="/admin/add-employee" className="rounded-lg bg-blue-600 px-5 py-3 text-center font-medium text-white hover:bg-blue-700">
                        +Add Employee
                    </Link>
                </div>
                {/*Employee Count */}
                <div className="mt-8 rounded-xl bg-white p-6 shadow">
                    <p className="text-sm font-medium text-slate-500">
                        Total Employees
                    </p>
                    <h2 className="mt-2 text-3xl font-bold text-slate-800">
                        {employees.length}
                    </h2>
                </div>
                {/*Search section*/}
                <div className="mt-8 rounded-xl bg-white p-6 shadow-sm">
                    <label className="mb-2 block font-medium text-slate-700">
                        Search Employees
                    </label>

                    <input
                        type="text"
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        placeholder="Search by name, email or position..."
                        className="w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-blue-500"
                    />
                </div>
                {/*Loading Msg */}
                {loading && (
                    <p className="mt-8 text-center text-slate-500">
                        Loading Employees....
                    </p>
                )}

                {/*Error Msg */}
                {error && (
                    <div className="mt-8 rounded-lg bg-red-100 p-4 text-red-700">
                        {error}
                    </div>
                )}

                {/*Employee table will go here*/}
                {!loading && !error && (
                    <div className="mt-8 overflow-x-auto rounded-xl bg-white shadow-sm">
                        <table className="w-full text-left">
                            <thead className="border-b bg-slate-50">
                                <tr>
                                    <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                                        Employee
                                    </th>

                                    <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                                        Email
                                    </th>

                                    <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                                        Phone
                                    </th>

                                    <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                                        Position
                                    </th>

                                    <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                                        Branch
                                    </th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-slate-100">
                                {filteredEmployees.map((employee) => (
                                    <tr
                                        key={employee._id}
                                        className="hover:bg-slate-50"
                                    >
                                        <td className="px-6 py-4 font-medium text-slate-800">
                                            {employee.name}
                                        </td>

                                        <td className="px-6 py-4 text-slate-600">
                                            {employee.email}
                                        </td>

                                        <td className="px-6 py-4 text-slate-600">
                                            {employee.phone}
                                        </td>

                                        <td className="px-6 py-4 text-slate-600">
                                            {employee.position}
                                        </td>

                                        <td className="px-6 py-4 text-slate-600">
                                            {employee.branch?.name || "Not Assigned"}
                                        </td>
                                    </tr>
                                ))}
                                {/*No Employees found */}
                                {filteredEmployees.length===0 && (
                                    <tr>
                                        <td
                                            colSpan="5"
                                            className="px-6 py-10 text-center">
                                                No employees found.
                                            </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );

}
export default EmployeeList;