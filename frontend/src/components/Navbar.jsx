import React, { useContext } from 'react';
import { AuthContext } from '../store/authContext'

var Navbar = () => {
	var { user, logout } = useContext(AuthContext);
	const [searchValue, setSearchValue] = React.useState("")

	return (
		<nav className="navbar">
			<div className="logo">
				<Link to="/">Fixathon Platform</Link>
			</div>
			<input 
				type="text" 
				value={searchValue} 
				onChange={(e) => setSearchValue(e.target.value)} 
				placeholder="Search tasks..." 
			/>
			<div className="links">
				{user ? (
					<>
						<span>Welcome, {user.name}</span>
						<button onClick={logout}>Logout</button>
					</>
				) : (
					<>
						<Link to="/login">Login</Link>
						<Link to="/register">Register</Link>
					</>
				)}
			</div>
		</nav>
	);
};

export default Navbar;
