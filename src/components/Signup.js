import React, { useState } from 'react';
import '../styles.css'; // Import your CSS file
import { useNavigate } from 'react-router-dom';

function Signup() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isRegistered, setIsRegistered] = useState(false);

  const handleRegister = () => {
    if (!name.trim() || !email.trim()) {
      alert('Please fill in both Name and Email.');
    } else if (password === confirmPassword) {
      setIsRegistered(true);

      setTimeout(() => {
        navigate('/login'); 
      }, 2000);
    } else {
      alert('Password and Confirm Password do not match.');
    }
  };

  return (
    <div className="login-container">
      <h2>Signup</h2>
      <div className="input-container">
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div className="input-container">
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <div className="input-container">
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>
      <div className="input-container">
        <input
          type="password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />
      </div>
      <button className="login-button" onClick={handleRegister}>
        Register
      </button>
      {isRegistered && (
        <p className="registration-success">User registered successfully!</p>
      )}
    </div>
  );
}

export default Signup;
