import {Routes, Route, Navigate} from "react-router-dom";
import Login from "./pages/auth/Login";
import AddEmployee from "./pages/admin/AddEmployee";
import EmployeeList from "./pages/admin/EmployeeList";
import EmployeeDetails from "./pages/admin/EmployeeDetails";
function App() {
    return(
        <Routes>
            {/*Login Page */}
            <Route path="/login" element={<Login/>}/>

            {/*Default Page */}
            <Route path="/" element={<Navigate to="/login" replace />}/>

            {/*Admin Employee Creation Page */}
            <Route path="/admin/add-employee" element={<AddEmployee/>}/>

            {/*Employee List Page */}
            <Route path="/admin/employees" element={<EmployeeList/>}/>
        
            {/*Employee Details */}
            <Route path="/admin/employees/:id" element={<EmployeeDetails/>}/>
        </Routes>
    )
}

export default App;