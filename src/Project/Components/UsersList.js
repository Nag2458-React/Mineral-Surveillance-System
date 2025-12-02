import { useEffect, useState } from "react";

function UserList() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  return (
    <div>
      <h2>User List</h2>
      {users.map((u) => (
        <p key={u.id}>
          {u.name} - {u.email}
        </p>
      ))}
    </div>
  );
}

export default UserList;
