import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function Tracking() {
  const [childName, setChildName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [email, setEmail] = useState('');
  const [safetyKey, setSafetyKey] = useState('');
  const [showKey, setShowKey] = useState(false);
  const navigate = useNavigate();

  const generateSafetyKey = async () => {
    if (!childName.trim() || !phoneNumber.trim() || !email.trim()) {
      alert('Please fill in all required fields: Child Name, Phone Number, and Email.');
      return;
    }
    try {
      const response = await axios.post('http://localhost:5000/api/register', {
        name: childName,
        phoneNumber,
        email,
      });
      setSafetyKey(response.data.safetyKey);
      setShowKey(true);
    } catch (error) {
      alert('Registration failed: ' + error.response?.data?.message || error.message);
    }
  };

  return (
    <div className="min-h-screen w-full bg-cover bg-center bg-fixed bg-[url('/child.png')]">
      <br />
      <br />
      <h1 className="text-4xl md:text-5xl font-bold mb-3 text-center text-white">"Secure their tiny steps, wherever it leads."</h1>
      <div className="p-2 rounded-lg shadow-lg flex justify-between gap-50 max-w-300 mt-40">
        <div className="flex-1 space-y-3">
          <p className="text-white text-lg">Enter your child's full name</p>
          <input
            type="text"
            placeholder="Child Full Name"
            value={childName}
            onChange={(e) => setChildName(e.target.value)}
            className="w-full p-3 bg-gray-700 border border-gray-600 rounded text-white placeholder-gray-400"
          />
          <p className="text-white text-lg">Enter parents/guardian phone number</p>
          <input
            type="tel"
            placeholder="Guardian/Parent's Phone Number"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            className="w-full p-3 bg-gray-700 border border-gray-600 rounded text-white placeholder-gray-400"
          />
          <p className="text-white text-lg">Enter Guardian/Parent's Email</p>
          <input
            type="email"
            placeholder="Guardian/Parent's Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 bg-gray-700 border border-gray-600 rounded text-white placeholder-gray-400"
          />
          <button
            onClick={generateSafetyKey}
            className="w-full bg-green-700 hover:bg-green-800 text-white font-bold py-2 px-4 rounded"
            disabled={!childName.trim() || !phoneNumber.trim() || !email.trim()}
          >
            REGISTER
          </button>
          {showKey && (
            <div className="space-y-5">
              <input
                type="text"
                value={safetyKey}
                readOnly
                className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white"
                placeholder="child safety key"
              />
              <p className="text-sm text-gray-400 mt-1">* Once display this key you must remember this 5 digit code</p>
            </div>
          )}
          <button
            className="w-full bg-red-700 hover:bg-red-800 text-white font-bold py-4 px-4 rounded mt-4"
            onClick={() => navigate('/inform')}
          >
            ---Inform Them---
          </button>
        </div>
        <div className="flex-1 p-1 rounded-lg shadow-lg">
          <ul className="space-y-5 ml- text-gray-300 text-3xl mt-1 max-w-350">
            <li>· Register your child here</li>
            <li>· Child must remember the safety key or note down and keep it safe with child</li>
            <li>· When the child wants to share his/her location to parents press the <p className="text-red-500 text-2xl">"Inform Them"</p> button and enter the <p className="text-green-500">safety key</p></li>
            <li>· Parents will inform child location and child status</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Tracking;