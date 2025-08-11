import "./index.css";
import { useState, useEffect } from "react";

interface IUsers {
  id: number;
  name: string;
  username: string;
  email?: string;
}

const App = () => {
  const [users, setUsers] = useState<IUsers[]>([]);

  useEffect(() => {
    const fetching = async () => {
      const res = await fetch("https://jsonplaceholder.typicode.com/users");
      const data: IUsers[] = await res.json();

      if (!res.ok) {
        throw new Error("Error");
      }

      setUsers(data);
    };
    fetching();
  }, []);
  return (
    <div className="w-100 hv-100 container">
      <div className="row table-responsive">
        <table className="table table-bordered table-striped">
          <thead className="table-dark">
            <tr>
              <th scope="col">#</th>
              <th scope="col">Name</th>
              <th scope="col">Username</th>
              <th scope="col">Email</th>
            </tr>
          </thead>
          <tbody>
            {users.length > 0 ? (
              users.map((u) => (
                <tr key={u.id}>
                  <th scope="row">{u.id}</th>
                  <td>{u.name}</td>
                  <td>{u.username}</td>
                  <td>{u.email}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4}>No data found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default App;
