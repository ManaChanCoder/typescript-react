import { useState } from "react";

// components
import UserForm from "./components/UserForm";

import "./index.css";

interface IUser {
  firstName: string;
  lastName: string;
  age: string;
  message: string;
}

const App = () => {
  const [information, setInformation] = useState<IUser>({
    firstName: "",
    lastName: "",
    age: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState<IUser>({
    firstName: "",
    lastName: "",
    age: "",
    message: "",
  });

  const handleOnchange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ): void => {
    const { name, value } = e.target;

    setInformation((prev) => ({
      ...prev,
      [name]: value,
    }));
    console.log(information);
  };

  const handleOnSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    setSubmitted({ ...information });
  };

  return (
    <div className=" px-5 py-2">
      <div className="d-flex gap-5">
        <form
          action=""
          onSubmit={handleOnSubmit}
          className="d-flex row gap-3 w-50"
        >
          <div className="d-flex gap-3">
            <div className="w-50">
              <label htmlFor="" className="d-block">
                First name
              </label>
              <input
                type="text"
                name="firstName"
                value={information.firstName}
                onChange={handleOnchange}
                className="w-100 outline-none"
              />
            </div>

            <div className="w-50">
              <label htmlFor="" className="d-block">
                Last name
              </label>
              <input
                type="text"
                name="lastName"
                value={information.lastName}
                onChange={handleOnchange}
                className="w-100 outline-none"
              />
            </div>
          </div>

          <div className="">
            <label htmlFor="" className="d-block">
              Age
            </label>
            <input
              type="text"
              name="age"
              value={information.age}
              onChange={handleOnchange}
              className="w-100 outline-none"
            />
          </div>
          <div className="">
            <textarea
              name="message"
              value={information.message}
              id=""
              className="w-100 outline-none"
              onChange={handleOnchange}
              placeholder="Message..."
            ></textarea>
          </div>
          <div className="d-flex justify-content-center">
            <button className="btn btn-success px-2 py-1 fs-3" type="submit">
              Submit
            </button>
          </div>
        </form>

        <UserForm
          firstName={submitted.firstName}
          lastName={submitted.lastName}
          age={submitted.age}
          message={submitted.message}
        />
      </div>
    </div>
  );
};

export default App;
