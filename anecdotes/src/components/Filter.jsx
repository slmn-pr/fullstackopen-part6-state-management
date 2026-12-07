import { useFilter } from "../store";

export default function Filter() {
  const setFilter = useFilter();

  const handleChange = (event) => {
    // the value of the input field is in event.target.value
    setFilter(event.target.value);
  };
  const style = {
    marginBottom: 10,
  };

  return (
    <div style={style}>
      filter <input onChange={handleChange} data-testid="filter" />
    </div>
  );
}
