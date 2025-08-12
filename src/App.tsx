import "./index.css";
import { useState, useEffect } from "react";

// icons & themeStore
import { CiLight } from "react-icons/ci";
import { MdDarkMode } from "react-icons/md";
import themeStore from "./store/themeStore";

interface IUsers {
  id: number;
  name: string;
  username: string;
  email?: string;
}

const App = () => {
  const [users, setUsers] = useState<IUsers[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const theme = themeStore((state) => state.theme);
  const toggleTheme = themeStore((state) => state.toggleTheme);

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

  useEffect(() => {
    document.body.classList.remove("light", "dark");
    document.body.classList.add(theme);
  }, [theme]);

  return (
    <div className="w-100 hv-100 container">
      <div className="row table-responsive">
        <div className="col d-flex justify-content-end align-items-center gap-3 p-0 my-2">
          <input
            type="text"
            placeholder="Search name..."
            className={`p-1 outline-none ${
              theme === "light" ? "" : "bg-dark text-white border-0"
            }`}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setSearchTerm(e.target.value)
            }
          />

          {theme === "light" ? (
            <MdDarkMode
              size={30}
              className="cursor-pointer scale-icon"
              onClick={toggleTheme}
            />
          ) : (
            <CiLight
              size={30}
              className="cursor-pointer scale-icon"
              onClick={toggleTheme}
            />
          )}
        </div>
        <table
          className={`table table-bordered table-striped ${
            theme === "light" ? "" : "table-dark"
          }`}
        >
          <thead className={theme === "light" ? "table-dark" : "table-light"}>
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
