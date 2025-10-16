import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [users, setUsers] = useState([]); // start empty
  const [newUser, setNewUser] = useState({ name: "", email: "" });
  const [editingUser, setEditingUser] = useState(null);

  // Add User
  const addUser = () => {
    if (!newUser.name || !newUser.email) return alert("Fill all fields!");

    const userToAdd = { ...newUser, id: Date.now() };
    setUsers([...users, userToAdd]);
    setNewUser({ name: "", email: "" });
  };

  // Delete User
  const deleteUser = (id) => {
    setUsers(users.filter((user) => user.id !== id));
  };

  // Update User (fixed → updates state directly)
  const updateUser = () => {
    if (!editingUser.name || !editingUser.email)
      return alert("Fill all fields!");

    setUsers(users.map((user) => (user.id === editingUser.id ? editingUser : user)));
    setEditingUser(null);
  };

  return (
    <div className="app-wrapper">
    <div className="app">
      <div className="content">
        <h1>🚀 Modern CRUD App</h1>

        {/* Add / Edit Form */}
        <div className="form-container">
          <h2>{editingUser ? "✏️ Edit User" : "➕ Add User"}</h2>
          <input
            type="text"
            placeholder="Enter name"
            value={editingUser ? editingUser.name : newUser.name}
            onChange={(e) =>
              editingUser
                ? setEditingUser({ ...editingUser, name: e.target.value })
                : setNewUser({ ...newUser, name: e.target.value })
            }
          />
          <input
            type="email"
            placeholder="Enter email"
            value={editingUser ? editingUser.email : newUser.email}
            onChange={(e) =>
              editingUser
                ? setEditingUser({ ...editingUser, email: e.target.value })
                : setNewUser({ ...newUser, email: e.target.value })
            }
          />
          {editingUser ? (
            <button className="btn update" onClick={updateUser}>
              Update
            </button>
          ) : (
            <button className="btn add" onClick={addUser}>
              Add
            </button>
          )}
        </div>

        {/* Users List */}
        <div className="users-list">
          {users.length === 0 ? (
            <p className="empty">No users yet. Add one!</p>
          ) : (
            users.map((user) => (
              <div key={user.id} className="user-card">
                <div>
                  <h3>{user.name}</h3>
                  <p>{user.email}</p>
                </div>
                <div className="actions">
                  <button
                    className="btn edit"
                    onClick={() => setEditingUser(user)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn delete"
                    onClick={() => deleteUser(user.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
    </div>
  );
}
