import {Routes, Route, Navigate} from "react-router-dom";
import Login from "./pages/auth/Login";
import AddEmployee from "./pages/admin/addEmployee";
function App() {
    return(
        <Routes>
            {/*Login Page */}
            <Route path="/login" element={<Login/>}/>

            {/*Default Page */}
            <Route path="/" element={<Navigate to="/login" replace />}/>

            <Route path="/addemployee" element={<AddEmployee/>}/>
        </Routes>
    )
}

export default App;