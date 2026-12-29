import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../../services/api";
function EmployeeDetails(){
    //Get Employee ID from the URL
    const {id}=useParams();

    //Store employee info
    const[employee,setEmployee]=useState(null);

    //Loading and error states
    const [loading, setLoading] = useState(true);
}
export default EmployeeDetails;