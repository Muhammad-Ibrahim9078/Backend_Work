import React, { useEffect, useState } from "react";

function App() {
  const [users, setUsers] = useState([]);
  const [userName, setUserName] = useState("");
  const [title, setTitle] = useState("");
  const [shift, setShift] = useState("");

  // GET USERS
  useEffect(() => {
    fetch("http://localhost:3000/users")
      .then((res) => res.json())
      .then((result) => {
        setUsers(result.data);
      });
  }, []);

  // POST USER
  const handleSubmit = async (e) => {
    e.preventDefault();

    const newUser = {
      userName,
      title,
      shift,
    };

    const res = await fetch("http://localhost:3000/todo/add", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newUser),
    });

    const result = await res.json();

    if (result.status) {
      setUsers((prev) => [...prev, result.data]); // UI update
      setUserName("");
      setTitle("");
      setShift("");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-8">Users Management</h1>

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        className="bg-white max-w-md mx-auto p-6 rounded-xl shadow mb-10"
      >
        <input
          type="text"
          placeholder="User Name"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          className="w-full mb-3 p-2 border rounded"
          required
        />

        <input
          type="text"
          placeholder="Job Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full mb-3 p-2 border rounded"
          required
        />

        <select
          value={shift}
          onChange={(e) => setShift(e.target.value)}
          className="w-full mb-4 p-2 border rounded"
          required
        >
          <option value="">Select Shift</option>
          <option value="Morning">Morning</option>
          <option value="Night">Night</option>
        </select>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          Add User
        </button>
      </form>

      {/* CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {users.map((user) => (
          <div key={user.id} className="bg-white rounded-xl shadow p-5">
            <h2 className="text-xl font-semibold">{user.userName}</h2>
            <p className="text-gray-600">Title: {user.title}</p>
            <p className="text-gray-600">Shift: {user.shift}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
