import { MdDelete } from "react-icons/md";
function ToDoItem({ todoName, todoDate, onDeleteClick }) {
  return (
    <>
      <div className="container text-center">
        <div className="row kg-row">
          <div className="col-4">{todoName}</div>
          <div className="col-4">{todoDate}</div>
          <div className="col-3">
            <button
              type="button"
              className="btn btn-danger kg-Button"
              onClick={() => onDeleteClick(todoName)}
            >
              <MdDelete />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
export default ToDoItem;
