import { useState } from "react";
import axios from "axios";

function SignOn() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault(); 
        if (username === "" || password === "") {
            setError("Please enter both username and password.");
            return;
        }   
        setError("");
        // Here you would typically send the username and password to your backend for authentication
        axios.post("http://localhost:8080/api/signon", {
    username: username,
    password: password
})
.then((res) => {
        console.log(res.data);
        alert(res.data);  
    })
    .catch((err) => {
        console.error(err);
        alert("Error occurred");
    });
       
    }                       
  return (
    <div>
      <h2>Sign-On</h2>
      {error && <p>{error}</p>}
      <form onSubmit={handleSubmit}>
        <label htmlFor="username">Username:</label>
        <input type="text" id="username" name="username" value={username} onChange={(e) => setUsername(e.target.value)} required />
        <br />
        <label htmlFor="password">Password:</label>
        <input type="password" id="password" name="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <br />
        <button type="submit">Sign On</button>
      </form>
    </div>
  );
}

export default SignOn;