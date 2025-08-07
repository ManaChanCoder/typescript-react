interface Props {
  count: number;
}

const Counter = ({ count }: Props) => {
  return (
    <div>
      <span className="fs-1 d-block text-center">{count}</span>
    </div>
  );
};

export default Counter;
