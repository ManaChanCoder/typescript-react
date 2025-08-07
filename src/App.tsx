import React from "react";

// components
import WelcomeCard from "./components/welcome_card/WelcomeCard";

const App = () => {
  const fullName = "Rhogenn Saingga";
  const age = 24;
  const isTrue = true;

  return (
    <div>
      <WelcomeCard fullName={fullName} age={age} isTrue={isTrue} />
    </div>
  );
};

export default App;
