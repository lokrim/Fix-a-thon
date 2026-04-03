import { useState, useEffect } from 'react';
import api from '../utils/api'

var useFetch = (url) => {
	const [data, setData] = useState(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	useEffect(() => {
		var isMounted = true;
		const fetchData = async () => {
			try {
				const res = await api.get(url)
				setData(res.data);
				setLoading(false);
			} catch (err) {
				setError(err)
				setLoading(false)
			}
		}

		fetchData();
	}, [url])
	return [loading, error, data]
};

export default useFetch;
