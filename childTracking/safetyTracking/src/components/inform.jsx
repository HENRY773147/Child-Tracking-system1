import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function Inform() {
  const [safetyKey, setSafetyKey] = useState('');
  const [status, setStatus] = useState('');
  const navigate = useNavigate();

  const handleSend = async () => {
    if (!safetyKey.trim() || !status.trim()) {
      alert('Please fill in both Safety Key and Status.');
      return;
    }
    try {
      const position = await new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject);
      });
      const { latitude, longitude } = position.coords;
      await axios.post('http://localhost:5000/api/inform', {
        safetyKey,
        status,
        latitude,
        longitude,
      });
      alert('Location and status sent successfully!');
      navigate('/');
    } catch (error) {
      alert('Error sending information: ' + error.response?.data?.message || error.message);
    }
  };

  return (
    <div className="min-h-screen w-full bg-cover bg-center bg-fixed bg-[url('/child.png')]">
      <br />
      <br />
      <br />
      <br />
      <br />
      <h1 className="text-4xl md:text-5xl font-bold mb-3 text-center text-white">Tell them you are here....</h1>
      <div className="p-2 rounded-lg shadow-lg max-w-200 mt-40">
        <div className="space-y-5">
          <p className="text-white text-lg">Enter your provided safety key</p>
          <input
            type="number"
            placeholder="safety key"
            value={safetyKey}
            onChange={(e) => setSafetyKey(e.target.value)}
            className="w-full p-3 bg-gray-700 border border-gray-600 rounded text-white placeholder-gray-400"
          />
          <p className="text-white text-lg">Enter the status you want to inform them</p>
          <textarea
            placeholder="describe your status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full p-3 h-32 bg-gray-700 border border-gray-600 rounded text-white placeholder-gray-400 resize-none"
          />
          <button
            className="w-100 bg-orange-700 hover:bg-orange-800 text-white font-bold py-4 px-4 rounded mt-4 text-2xl ml-50"
            onClick={handleSend}
          >
            ---SEND---
          </button>
        </div>
      </div>
    </div>
  );
}

export default Inform;