interface ICardProps {
  title: string;
  subTitle: string;
}

interface Book {
  book: ICardProps[];
}

const Card = ({ book }: Book) => {
  return (
    <div className="container d-flex justify-content-center p-3">
      <div className="row d-flex justify-content-center gap-3">
        {book.length > 0 ? (
          book.map((b) => (
            <div className="card col-md-3">
              <div className="card-body">
                <h3 className="">{b.title}</h3>
                <p className="">{b.subTitle}</p>
              </div>
            </div>
          ))
        ) : (
          <p className="">No List Found</p>
        )}
      </div>
    </div>
  );
};

export default Card;
