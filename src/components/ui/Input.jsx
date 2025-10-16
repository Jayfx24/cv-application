function Input({ type = "text", value, onChange, placeholder, className, id, category ,required = true }) {
  return (
    <input
      type={type}
      className={className}
      name={id}
      id={id}
      value={value}
      onChange={(e) => category ? onChange(e, category): onChange(e)}
      placeholder={placeholder}
      required={required}
    />
  );
}

export default Input;
