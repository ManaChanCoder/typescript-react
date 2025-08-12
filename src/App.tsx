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
  const [searchTerm, setSearchTerm] = useState<string>("");

  useEffect(() => {
    const fetching = async () => {
      const res = await fetch("https://jsonplaceholder.typicode.com/users");
      const data: IUsers[] = await res.json();

      if (!res.ok) {
        throw new Error("Error");
      }
      const filteredData = data.filter((user) =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase())
      );

      setUsers(filteredData);
    };
    fetching();
  }, [searchTerm]);

  return (
    <div className="w-100 hv-100 container">
      <div className="row table-responsive">
        <div className="col d-flex justify-content-end p-0 my-2">
          <input
            type="text"
            placeholder="Search name..."
            className="p-1 outline-none"
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setSearchTerm(e.target.value)
            }
          />
        </div>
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
                <td colSpan={4} className="text-center">
                  No data found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default App;
