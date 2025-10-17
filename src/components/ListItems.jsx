function ListItems({items}) {
    console.log(items)
  return (
    <ul>
      {items.map((item) => (
        <ListItem text={school} id={item.id} /> 
      ))}
    </ul>
  );
}

function ListItem({ id, className, text }) {
  return (
    <li className={className} id={id}>
      {text}
    </li>
  );
}


export default ListItems