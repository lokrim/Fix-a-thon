import React, { createContext, useState, useEffect } from 'react';

var AuthContext = createContext();

export var AuthProvider = ({ children }) => {
	var [user, setUser] = useState(null);

	useEffect(() => {
		fetch("/api/auth", { headers: { "auth": localStorage.getItem("token") } })
			.then(res => res.json())
			.then(data => setUser(data))
	}, []);

	var login = (userData) => setUser(userData);
	const logout = () => {
		setUser(null);
		localStorage.removeItem("token");
	}

	return (
		<AuthContext.Provider value={{ user, login, logout }}>
			{children}
		</AuthContext.Provider>
	);
}
