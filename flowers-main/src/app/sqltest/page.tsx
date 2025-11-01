"use client";
import { useEffect, useState } from "react";

export default function UserForm() {
  const [name, setName] = useState("");
  const [users, setUsers] = useState([]);
  const [pulseData, setPulseData] = useState([]);
  const [createTime, setCreateTime] = useState(""); // Move createTime to state

  // Fetch users from the backend
  const fetchUsers = async () => {
    const res = await fetch("http://localhost:3001/users");
    const data = await res.json();
    setUsers(data);
  };

  // Fetch pulse data from the backend
  const fetchPulseData = async () => {
    const res = await fetch("http://localhost:3001/pulseData"); // Assuming the endpoint for pulse data is `/pulseData`
    const data = await res.json();
    setPulseData(data);
  };

  // Fetch users and pulse data on component mount
  useEffect(() => {
    fetchUsers();
    fetchPulseData();
  }, []);

  // Set createTime once component is mounted
  useEffect(() => {
    if (typeof window !== "undefined") {
      const time = new Date().toLocaleString(); // Get the current time on client-side
      setCreateTime(time);
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (createTime) {
      // Ensure createTime is available
      await fetch("http://localhost:3001/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name_c: name, createTime }),
      });

      setName("");
      fetchUsers();
    }
  };

  return (
    <div className="max-w-md p-4 mx-auto mt-10 border rounded-lg shadow-md">
      <h2 className="mb-4 text-xl font-semibold">Add User</h2>
      <form onSubmit={handleSubmit} className="flex flex-col space-y-3">
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="p-2 border rounded"
        />
        <button type="submit" className="p-2 text-white bg-blue-500 rounded">
          Submit
        </button>
      </form>

      <h3 className="mt-6 text-lg font-medium">User List</h3>
      <ul className="mt-3">
        {users.map((user) => (
          <li key={user.id} className="py-2 border-b">
            {user.name_c} - {user.createTime}
          </li>
        ))}
      </ul>

      <h3 className="mt-6 text-lg font-medium">Pulse Data</h3>
      <ul className="mt-3">
        {pulseData.map((pulse) => (
          <li key={pulse.id} className="py-2 border-b">
            BPM: {pulse.bpm} - Timestamp: {pulse.timestamp}
          </li>
        ))}
      </ul>
    </div>
  );
}
