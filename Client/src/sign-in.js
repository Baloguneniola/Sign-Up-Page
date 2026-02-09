import "./sign-in.css";
import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";

function SignInForm({ toggleForm, onSignupSuccess }) {
  const [showPassword, setShowPassword] = useState(false);
  const [showCPassword, setShowCPassword] = useState(false);
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [cpassword, setCPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!firstname || !lastname || !email || !password || !cpassword) {
      setError("All fields are required");
      return;
    }

    if (password !== cpassword) {
      setError("Passwords do not match");
      return;
    }


    const response = await fetch("http://localhost:5000/sign-in", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        firstname,
        lastname,
        email,
        password,
        confirmpassword: cpassword
      })
    });

    const data = await response.json();

    if (!response.ok) {
      setError(data.message);
      return;
    }
   
    setSuccess(data.message);
    
    setFirstname("");
    setLastname("");
    setEmail("");
    setPassword("");
    setCPassword("");

    setTimeout(() => {
      toggleForm();
    }, 2000);
  };

  return (
    <div className="sign">
      <h2>Sign Up</h2>

      <form onSubmit={handleSubmit}>
        <label>First Name:</label>
        <input type="text" value={firstname} onChange={e => setFirstname(e.target.value)} required />

        <label>Last Name:</label>
        <input type="text" value={lastname} onChange={e => setLastname(e.target.value)} required />

        <label>Email:</label>
        <input type="email" value={email} onChange={e => setEmail(e.target.value)} required />

        <label>Password:</label>
        <div className="password-container">
          <input
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />
          <span onClick={() => setShowPassword(!showPassword)}>
            <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} />
          </span>
        </div>

        <label>Confirm Password:</label>
        <div className="password-container">
          <input
            type={showCPassword ? "text" : "password"}
            value={cpassword}
            onChange={e => setCPassword(e.target.value)}
            required
          />
          <span onClick={() => setShowCPassword(!showCPassword)}>
            <FontAwesomeIcon icon={showCPassword ? faEyeSlash : faEye} />
          </span>
        </div>

        {error && <p style={{ color: 'red' }}>{error}</p>}
        {success && <p style={{ color: 'green' }}>{success}</p>}

        <input type="submit" value="Sign Up" />

        <p className="log">
          Already have an account? <a href="#" onClick={toggleForm}>Log In</a>
        </p>
      </form>
    </div>
  );
}

export default SignInForm;
