import { useState } from "react";
export default function useFormSection(handleSave, categoryItems, newObj) {
  const [items, setItems] = useState(categoryItems);
  const [currentItem, setCurrentItem] = useState(newObj);
  const [status, setStatus] = useState({
    show: items.length === 0 ? true : false,
    update: false,
  });

  function handleChange(e) {
    const { name, value } = e.target;
    const updated = { ...currentItem, [name]: value };
    setCurrentItem(updated);
  }

  function handleNew() {
    const newItem = { id: crypto.randomUUID(), ...currentItem };
    const updatedList = [...items, newItem];

    setItems(updatedList);
    handleSave(updatedList);
    setStatus((prev) => ({ ...prev, show: false }));
  }
  function handleAdd() {
    setStatus((prev) => ({ ...prev, show: true }));
    setCurrentItem(newObj);
  }

  function handleEdit(item) {
    setCurrentItem(item);
    setStatus({ show: true, update: true });
  }

  function handleUpdate() {
    const updated = items.map((item) =>
      item.id === currentItem.id ? currentItem : item
    );
    setItems(updated);
    handleSave(updated);
    setStatus({ show: false, update: false });
  }
  // handle Delete
  function handleDelete(deleteItem) {
    const updated = items.filter((item) => item.id !== deleteItem.id);
    setItems(updated);
    handleSave(updated);
    setCurrentItem(newObj)
    setStatus({
      show: items.length < 1 ? true : false,
      update: false,
    });
    
  }

  return {
    items,
    currentItem,
    status,
    handleChange,
    handleAdd,
    handleEdit,
    handleUpdate,
    handleNew,
    setCurrentItem,
    handleDelete,
  };
}
