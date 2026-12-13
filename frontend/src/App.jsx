import {Routes, Route, Navigate} from "react-router-dom";
import Login from "./pages/auth/Login";
import AddEmployee from "./pages/admin/AddEmployee";
function App() {
    return(
        <Routes>
            {/*Login Page */}
            <Route path="/login" element={<Login/>}/>

            {/*Default Page */}
            <Route path="/" element={<Navigate to="/login" replace />}/>

            <Route path="/admin/add-employee" element={<AddEmployee/>}/>
        </Routes>
    )
}

export default App;