interface Props {
  firstName: string;
  lastName: string;
  age: string;
  message: string;
}

const UserForm = ({ firstName, lastName, age, message }: Props) => {
  console.log(firstName);
  return (
    <div>
      <div className="">
        <h3>{`Fullname: ${lastName} ${firstName}`}</h3>
        <p>{`Age: ${age}`}</p>
        <p>{message}</p>
      </div>
    </div>
  );
};

export default UserForm;
