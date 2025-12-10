export function Button({ type = "button", text, icon, handleClick, className, id }) {
  return (
    <button
      type={type}
      className={className}
      id={id}
      onClick={(e) => {
        handleClick(e);
      }}
    >
      {icon}
      <span className="btn-text">{text}</span>
    </button>
  );
}

export function SaveUpdateButton({ isUpdate, onSave, onUpdate, id, className = "save-update-btn" }) {
  return (
    <Button
      text={isUpdate ? "Update" : "Save"}
      id={id}
      handleClick={isUpdate ? onUpdate : onSave}
      className={className}
    />
  );
}
export default Button;
