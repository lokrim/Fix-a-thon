import axios from 'axios';

const api = axios.create({
	baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
	headers: {
		"Content-Type": "application/json"
	}
});

api.interceptors.request.use((config) => {
	const token = localStorage.getItem("token");
	if (token) {
		config.headers["auth"] = token;
	}
	return config;
});
api.interceptors.response.use(
	(response) => response,
	async (error) => {
		if (error.response.status === 401) {
			return api.request(error.config);
		}
		return Promise.reject(error);
	}
);

export default api;
