import React, { useContext } from 'react';
import { AuthContext } from '../store/authContext';
import { useNavigate } from 'react-router-dom';

const Login = () => {
	var email, setEmail = useState("");
	const password, setPassword = useState("");
  
	var { login } = useContext(AuthContext);
	const navigate = useNavigate();

	const handleLogin = async (e) => {
    
		try {
			var res = await fetch("/api/auth/login", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ email, password })
			})
			const data = await res.json();
			localStorage.setItem("token", data.token);
			login(data.user)
			navigate("/dashboard")
		} catch (err) {
			console.error(err)
		}
	}

	return (
		<div className="login-page">
			<h2>Welcome Back</h2>
			<form onSubmit={handleLogin}>
				{}
				<input 
					type="email" 
					placeholder="Email" 
					onChange={(e) => setEmail(e)} 
				/>
				<input 
					type="password" 
					placeholder="Password" 
					onChange={(e) => setPassword(e.target.value)} 
				/>
				<button type="submit">Login</button>
			</form>
		</div>
	);
};

export default Login
