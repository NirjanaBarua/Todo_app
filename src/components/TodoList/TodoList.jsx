import React from 'react';

const TodoList = ({ todos = [] }) => {
  return (
    <div >
      <ul>
        {todos.length === 0 ? (
          <p className="text-gray-500 text-center">No tasks yet</p>
        ) : (
          todos.map((todo, index) => (
            <li key={index} className="p-2 border rounded-lg">
              {todo.text}
            </li>
          ))
        )}
      </ul>
    </div>
  );
};

export default TodoList;