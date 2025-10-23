export function ItemList({ lists }) {
  return <ul>{lists}</ul>;
}

export function ListItem({ children, onClick }) {
  return <li onClick={onClick}>{children}</li>;
}
