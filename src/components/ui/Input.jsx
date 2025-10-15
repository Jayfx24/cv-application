function Input({ type = "text", value, onChange, placeholder, className, id, required = true }) {
  return (
    <input
      type={type}
      className={className}
      name={id}
      id={id}
      value={value}
      onChange={(e) => onChange(e, "personalInfo")}
      placeholder={placeholder}
      required={required}
    />
  );
}

export default Input;
