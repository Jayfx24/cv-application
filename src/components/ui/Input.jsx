function Input({
  type = "text",
  value,
  onChange,
  placeholder,
  className,
  id,
  name,
  required = true,
}) {
  return (
    <input
      type={type}
      className={className}
      name={name ? name : id}
      id={id}
      value={value}
      onChange={(e) => onChange(e)}
      placeholder={placeholder}
      required={required}
    />
  );
}

export default Input;
