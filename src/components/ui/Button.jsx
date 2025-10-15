function Button({ type = "button", text, handleClick, className, id }) {
  return (
    <button
      type={type}
      className={className}
      id={id}
      onClick={(e) => {
        handleClick(e);
      }}
    >
      {text}
    </button>
  );
}

export default Button;
