import {Routes, Route, Navigate} from "react-router-dom";
import Login from "./pages/auth/Login";
function App() {
    return(
        <Routes>
            {/*Login Page */}
            <Route path="/login" element={<Login/>}/>

            {/*Default Page */}
            <Route path="/" element={<Navigate to="/login" replace />}/>
        </Routes>
    )
}

export default App;