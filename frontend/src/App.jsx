import axios from 'axios';
import { useState } from 'react'


function App() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("http://localhost:8000/api/contact", { name, message },

      )
      console.log("backend resposne ", response.data);
    } catch (e) {
      console.log(e.message);
    }
    console.log({ name, message });
    setMessage("");
    setName("");
  }

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-4">
      <div className="bg-gray-100 p-10 rounded-3xl shadow-2xl border border-gray-200 flex flex-col items-center space-y-8 w-full max-w-lg">
        <h1 className="text-4xl font-bold text-gray-900">Welcome to my website</h1>
        <div className="w-full flex flex-col space-y-4">
          <input
            type="text"
            className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-grey-500 transition-all bg-white"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder='Enter your name'
          />
          <textarea
            className="w-full p-3 border border-gray-300 rounded-xl h-32 focus:outline-none focus:ring-2 focus:ring-grey-500 transition-all bg-white"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder='Enter your message'
          />
          <button
            className="w-full bg-pink-400 hover:bg-pink-400 text-white font-bold py-4 rounded-xl shadow-lg shadow-pink-200 transition-all active:scale-95"
            onClick={handleSubmit}
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  )
}

export default App
