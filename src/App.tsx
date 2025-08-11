import "./index.css";

// components
import Card from "./components/Card";

interface IBookList {
  title: string;
  subTitle: string;
}

const App = () => {
  const bookList: IBookList[] = [
    {
      title: "BeeKeeper",
      subTitle:
        "A relentless tale of vengeance and justice, where a former operative turns into an unstoppable force, battling corruption and deceit with precision, fury, and an unbreakable code of honor.",
    },
    {
      title: "Prison Break",
      subTitle:
        "A brilliant structural engineer hatches an audacious plan to infiltrate prison, outwit deadly foes, and rescue his brother from execution, igniting a gripping saga of loyalty, sacrifice, and relentless escape.",
    },
    {
      title: "Pagpag",
      subTitle:
        "A group of friends ignores a Filipino funeral superstition, unleashing a vengeful spirit that hunts them one by one, forcing them to confront chilling secrets and the curse they awakened.",
    },
  ];

  return (
    <div className="hv-100 d-flex align-items-center bg-dark text-white">
      <Card book={bookList} />
    </div>
  );
};

export default App;
