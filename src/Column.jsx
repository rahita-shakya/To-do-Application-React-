import { Droppable, Draggable } from "@hello-pangea/dnd";
import TaskCard from "./TaskCard";

function Column({ title, status, tasks }) {
  return (
    <div className="column">
      <h2>{title}</h2>
      <Droppable droppableId={status}>
        {/* here upper code is used as each column has a unique ID 
        so taks know which column they belong to  */}
        {(provided) => (
          <div
            ref={provided.innerRef}
            // links the DOM element to the drag-and-drop system
            {...provided.droppableProps}
            className="task-list"
          >
            {tasks.map((task, index) => (
              <Draggable key={task.id} draggableId={task.id.toString()} index={index}>
                {(provided) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                  >
                    {/* to display task */}
                    <TaskCard task={task} />
                  </div>
                )}
              </Draggable>
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  );
}

export default Column;
