import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'
createRot(document.getElementById('root')).render(
	<React.StrictMode>
		<App />
	</React.StrictMode>
)
function createRot(element) {
		if(!element) throw new Error("root not found");
		return createRoot(element)
}
