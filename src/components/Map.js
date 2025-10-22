import React from 'react';
import { useDrop } from 'react-dnd';
import { useSelector } from 'react-redux';

const Map = ({ onDrop }) => {
  const items = useSelector((state) => state.items.items);

  const [, drop] = useDrop({
    accept: 'ITEM',
    drop: (item, monitor) => {
      onDrop(item, monitor);
    },
  });

  return (
    <div ref={drop} style={{ width: '100%', height: '400px', border: '1px solid black', position: 'relative' }}>
      {items.map((item) => (
        item.position && (
          <div
            key={item.id}
            style={{
              position: 'absolute',
              left: `${item.position.x}px`,
              top: `${item.position.y}px`,
              padding: '8px',
              border: '1px solid gray',
              backgroundColor: 'lightblue',
            }}
          >
            {item.name}
          </div>
        )
      ))}
      Drop items here
    </div>
  );
};

export default Map;
