export function ItemList({ lists, className }) {
  return <ul className={className}>{lists}</ul>;
}

export function ListItem({ children, onClick, className }) {
  return (
    <li className={className} onClick={onClick}>
      {children}
    </li>
  );
}
