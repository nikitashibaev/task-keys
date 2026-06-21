import { useState, useRef, useEffect } from 'react';
import { IItem } from './index';

export function Keys(props: { initialData: IItem[]; sorting: 'ASC' | 'DESC' }) {
    const { initialData, sorting } = props;
    const [items, setItems] = useState<IItem[]>(initialData);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [editValue, setEditValue] = useState<string>('');
    const inputRef = useRef<HTMLInputElement | null>(null);
    const [currentSorting, setCurrentSorting] = useState(sorting);

    useEffect(() => {
        setItems(initialData);
    }, [initialData]);

    useEffect(() => {
        setCurrentSorting(sorting);
    }, [sorting]);

    const sortedItems = [...items].sort((a, b) => {
        if (currentSorting === 'ASC') {
            return a.id - b.id;
        } else {
            return b.id - a.id;
        }
    });

    const handleNameClick = (item: IItem) => {
        setEditingId(item.id);
        setEditValue(item.name);
        setTimeout(() => {
            if (inputRef.current) {
                inputRef.current.focus();
            }
        }, 0);
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setEditValue(e.target.value);
    };

    const handleSave = () => {
        if (editingId !== null) {
            setItems((prevItems) =>
                prevItems.map((item) =>
                    item.id === editingId
                        ? { ...item, name: editValue.trim() || item.name }
                        : item,
                ),
            );
            setEditingId(null);
        }
    };

    const handleCancel = () => {
        setEditingId(null);
        setEditValue('');
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleSave();
        } else if (e.key === 'Escape') {
            e.preventDefault();
            handleCancel();
        }
    };

    const handleBlur = () => {};

    return (
        <div>
            {sortedItems.map((item) => (
                <div key={item.id}>
                    {editingId === item.id ? (
                        <input
                            ref={inputRef}
                            type="text"
                            value={editValue}
                            onChange={handleInputChange}
                            onKeyDown={handleKeyDown}
                            onBlur={handleBlur}
                        />
                    ) : (
                        <span onClick={() => handleNameClick(item)}>
                            {item.name}
                        </span>
                    )}
                </div>
            ))}
        </div>
    );
}
