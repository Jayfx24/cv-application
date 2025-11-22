export function ItemList({ children, lists, className }) {
  // need to refactor - remove lists and only use children
  return <ul className={className}>{lists ? lists : children}</ul>;
}

export function ListItem({ children, onClick, className }) {
  return (
    <li className={className} onClick={onClick}>
      {children}
    </li>
  );
}

function ListItemWithDelete({ children, onClick, className }){
   return (
    <li className={className} onClick={onClick}>
      {children}
      
    </li>
  );
}