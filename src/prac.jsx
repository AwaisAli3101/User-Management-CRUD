import { useState } from "react";

function Crud() {
  const [users, setUsers] = useState([]);
  const [newUser, setNewUser] = useState({ name: "", email: "" });
  const [editingUser, setEditingUser] = useState(null);

  const AddUser = () => {
    if (!newUser.name || !newUser.email) {
      return alert("Fill All Fields");
    }

    const userToAdd = { ...newUser, id: Date.now() };
    setUsers(...users, userToAdd);
    setNewUser({ name: "", email: "" });
  };

  const deleteUser = (id) => {
    setUsers(users.filter((user) => user.id !== id));
  };

  const UpdateUser = (id) => {
    if (!editingUser.name || !editingUser.email) {
      return alert("Fill all fields");
    }
    setUsers(users.map((user) => (editingUser.id === id ? editingUser : user)));
    setEditingUser(null);
  };
  return <div>
    <h1>Modern CRUD App</h1>
    <h2>{editingUser ? "Editing User" : "Adding User"}</h2>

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

          <input type="email"
          placeholder="Enter Name"
          value={editingUser ? editingUser.email : newUser.email}
          onChange={(e)=>
                 editingUser ? setEditingUser({...editingUser,email:e.target.value}):
                 setNewUser({...newUser,email:e.target.value})
          } 

         
          
          />

          {
            editingUser ? (
                <button onChange={UpdateUser}>Update User</button>
            ):(
                <button onChange={AddUser}>Add User</button>
            )
          }

          
  </div>;
}

export default Crud;
