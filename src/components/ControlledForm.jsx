import { useState } from "react";

const ControlledForm = () =>{
const[username,setUsername]=useState();
const[password,setPassword]=useState();

const changeUsername = (event) =>{
    setUsername(event.target.value)
}
const changePassword = (event) =>{
    setPassword(event.target.value)
}


    const handleSubmit = (e) =>{
        e.preventDefault();
        alert("Username = "+username +" Password = "+password);
        document.writeln("Welcome User : "+username);

    }
    return(
        <>
            <form onSubmit={handleSubmit}>
                Username :  <input type="text"
                                   value={username}  
                                   onChange={changeUsername}/>
                Password :  <input type="password"
                                   value={password}  
                                   onChange={changePassword}/>
                <button type="submit">Submit</button>
            </form>
        </>
    )
}
export default ControlledForm;