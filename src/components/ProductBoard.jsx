import { useEffect, useState } from 'react';
import axios from 'axios';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';


export default function ProductBoard() {
  const [columns, setColumns] = useState({
    pending: [],
    inProgress: [],
    completed: [],
  });

  useEffect(() => {
    axios.get('https://dummyjson.com/todos').then((res) => {
      const pending = res.data.todos.filter((t) => !t.completed);
      const completed = res.data.todos.filter((t) => t.completed);
      setColumns({ pending, inProgress: [], completed });
    });
  }, []);

  const onDragEnd = (result) => {
    if (!result.destination) return;
    const sourceCol = result.source.droppableId;
    const destCol = result.destination.droppableId;

    const sourceItems = Array.from(columns[sourceCol]);
    const [movedItem] = sourceItems.splice(result.source.index, 1);

    const destItems = Array.from(columns[destCol]);
    destItems.splice(result.destination.index, 0, movedItem);

    setColumns({
      ...columns,
      [sourceCol]: sourceItems,
      [destCol]: destItems,
    });
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="flex space-x-4">
        {['pending', 'inProgress', 'completed'].map((col) => (
          <Droppable key={col} droppableId={col}>
            {(provided) => (
              <div
                ref={provided.innerRef}
                {...provided.droppableProps}
                className="w-1/3 bg-gray-200 p-4 rounded"
              >
                <h3 className="font-bold text-lg mb-2">{col}</h3>
                {columns[col].map((item, index) => (
                  <Draggable key={item.id} draggableId={item.id.toString()} index={index}>
                    {(provided) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                        className="bg-white p-3 mb-2 rounded shadow"
                      >
                        {item.todo}
                      </div>
                    )}
                  </Draggable>
                ))}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        ))}
      </div>
    </DragDropContext>
  );
}
