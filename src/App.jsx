import AppName from "./Components/AppName";
import AddToDo from "./Components/AddToDo";

import ToDoItems from "./Components/ToDoItems";
import WelcomeMassage from "./Components/WelcomeMessage";

import "./App.css";
import { useState } from "react";
function App() {
  const [todoItems, setToDOItems] = useState([]);
  const handleNewItem = (itemName, itemDueDate) => {
    console.log(`New Item Added : ${itemName} Date ${itemDueDate}`);
    const newTodoItems = [
      ...todoItems,
      { name: itemName, dueDate: itemDueDate },
    ];
    setToDOItems(newTodoItems);
  };

  const handleDeleteItem = (todoItemName) => {
    const newTodoItems = todoItems.filter((item) => item.name !== todoItemName);
    setToDOItems(newTodoItems);
    console.log(`Item Deleted :${todoItemName}`);
  };
  return (
    <center>
      <AppName></AppName>
      <AddToDo onNewItem={handleNewItem}></AddToDo>
      {todoItems.length === 0 && <WelcomeMassage></WelcomeMassage>}
      <ToDoItems
        todoItems={todoItems}
        onDeleteClick={handleDeleteItem}
      ></ToDoItems>
    </center>
  );
}

export default App;
