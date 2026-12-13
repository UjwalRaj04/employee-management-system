import { useState } from "react";

function AddEmployee(){
    
    //Store employee name
    const [name, setName]=useState("");

    //Store employee email
    const [email,setEmail]=useState("");

    const handleSubmit=(event)=>{
        event.preventDefault();
        
        console.log("Employee Name:",name);
        console.log("Employee email:",email);
    };

    return(
        <div className="min-h-screen bg-slate-100 p-8">
            <h1 className="text-3xl font-bold text-slate-800 mt-2">Add new Employee</h1>
            <p>Create a new employee record for Shiftmate.</p>
        </div>
    );
};

export default AddEmployee;