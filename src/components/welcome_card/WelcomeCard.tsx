import React from "react";

interface Props {
  fullName: string;
  age: number;
  isTrue: boolean;
}

const WelcomeCard = (props: Props) => {
  return (
    <div>
      <p>{`Fullname: ${props.fullName}`}</p>
      <p>{`Age: ${props.age}`}</p>
      <p>{`is a Man: ${props.isTrue}`}</p>
    </div>
  );
};

export default WelcomeCard;
