function Button({ type = "button", text, onChange, className, id }) {
  return (
    <button type={type} className={className} id={id} onChange={onChange}>
      {text}
    </button>
  );
}

export default Button;
