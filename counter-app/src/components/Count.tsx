type CountProps = {
  count: number;
};

const Count = ({ count }: CountProps) => {
  return <h2>{count}</h2>;
};

export default Count;
