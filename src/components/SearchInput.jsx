export default function SearchInput({ value, onChange, placeholder }) {
  return (
    <input
      className="search_input"
      type="text"
      value={value}
      placeholder={placeholder}
      onChange={(event) => onChange(event.target.value)}
    />
  );
}
