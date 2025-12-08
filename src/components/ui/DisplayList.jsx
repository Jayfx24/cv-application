import { ItemList } from "../ListItems";

export default function DisplayList({ itemList }) {
  return (
    <div className="form-section-list">
      <span className="tap-to-edit">Tap an item to edit</span>

      <ItemList className="form-section-items">{itemList}</ItemList>
    </div>
  );
}
