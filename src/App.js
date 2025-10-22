import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchItems, updateItemPosition } from './features/items/itemsSlice'; 
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import DraggableItem from './components/DraggableItem';
import Map from './components/Map';

const App = () => {
    const dispatch = useDispatch();
    const items = useSelector((state) => state.items.items);
    const itemStatus = useSelector((state) => state.items.status);
    const error = useSelector((state) => state.items.error);

    useEffect(() => {
        if (itemStatus === 'idle') {
            dispatch(fetchItems());
        }
    }, [itemStatus, dispatch]);

    const handleDrop = (item, monitor) => {
        const delta = monitor.getDifferenceFromInitialOffset();
        if (delta) {
            const newPosition = {
                x: (item.position?.x || 0) + delta.x,
                y: (item.position?.y || 0) + delta.y,
            };

            console.log('Dropped item:', item);
            console.log('New Position:', newPosition);

            dispatch(updateItemPosition({ id: item.id, position: newPosition }));
        } else {
            console.log('Delta is undefined');
        }
    };

    return (
        <DndProvider backend={HTML5Backend}>
            <div>
                <h1>Drag and Drop Items</h1>
                <div style={{ display: 'flex' }}>
                    <div style={{ width: '200px' }}>
                        {items.map((item) => (
                            <DraggableItem key={item.id} item={item} />
                        ))}
                    </div>
                    <Map onDrop={handleDrop} />
                </div>
                {error && <p>{error}</p>}
            </div>
        </DndProvider>
    );
};

export default App;
