import React, { useState } from 'react';
import TextField from './TextField';
import TextButton from './TextButton';
import allItemsData from '../assets/all-items-and-ids.json';
import { MdLock, MdLockOpen, MdDelete } from 'react-icons/md';

type RecipeInput = {
    id: string;
    itemId: string;
    itemName: string;
    quantity: string;
    isIdLocked: boolean;
};

type RecipeInputsProps = {
    value: RecipeInput[];
    onChange: (inputs: RecipeInput[]) => void;
    onAddInput?: () => void;
};

const RecipeInputs: React.FC<RecipeInputsProps> = ({ value, onChange, onAddInput }) => {
    const [searchTerms, setSearchTerms] = useState<Record<string, string>>({});
    const [focusedInputs, setFocusedInputs] = useState<Record<string, boolean>>({});
    const [errorInputs, setErrorInputs] = useState<Record<string, boolean>>({});

    const addInput = () => {
        const newInput: RecipeInput = {
            id: `input-${Date.now()}`,
            itemId: '',
            itemName: '',
            quantity: '1',
            isIdLocked: true,
        };
        onChange([...value, newInput]);
    };

    const removeInput = (id: string) => {
        // Prevent removing the last input
        if (value.length > 1) {
            onChange(value.filter(input => input.id !== id));
        }
    };

    const updateInput = (id: string, field: keyof RecipeInput, newValue: any) => {
        onChange(
            value.map(input =>
                input.id === id ? { ...input, [field]: newValue } : input
            )
        );
    };

    const handleItemSelection = (id: string, selectedItemId: string) => {
        const selectedItem = allItemsData.find(item => item.id === selectedItemId);
        if (selectedItem) {
            onChange(
                value.map(input =>
                    input.id === id
                        ? { ...input, itemId: selectedItemId, itemName: selectedItem.name }
                        : input
                )
            );
        } else {
            // Clear itemId if no valid selection
            onChange(
                value.map(input =>
                    input.id === id
                        ? { ...input, itemId: '', itemName: selectedItemId }
                        : input
                )
            );
        }
        // Remove search term after selection
        setSearchTerms(prev => {
            const newTerms = { ...prev };
            delete newTerms[id];
            return newTerms;
        });
    };

    const toggleIdLock = (id: string) => {
        const input = value.find(input => input.id === id);
        const newLockedState = !input?.isIdLocked;
        updateInput(id, 'isIdLocked', newLockedState);
        
        // Clear error when unlocking
        if (!newLockedState) {
            setErrorInputs(prev => ({ ...prev, [id]: false }));
        } 
        // Validate when locking with existing itemId
        else if (input?.itemId) {
            const isValid = allItemsData.some(item => item.id === input.itemId);
            setErrorInputs(prev => ({ ...prev, [id]: !isValid }));
        }
    };

    const getFilteredItems = (inputId: string) => {
        const searchTerm = searchTerms[inputId] || '';
        if (!searchTerm) return allItemsData;
        return allItemsData.filter(item =>
            item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.id.toLowerCase().includes(searchTerm.toLowerCase())
        );
    };

    return (
        <div>
            {/* Input sub-cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-row-gap)' }}>
            {value.map((input, index) => (
                <div 
                    key={input.id}
                    style={{
                        background: 'var(--color-surface-subcard-bg)',
                        borderRight: '1px solid var(--color-surface-subcard-border)',
                        borderTop: '1px solid var(--color-surface-subcard-border)',
                        borderBottom: '1px solid var(--color-surface-subcard-border)',
                        borderLeft: '3px solid var(--color-surface-subcard-accent)',
                        borderRadius: '0.375rem',
                        padding: 'var(--spacing-subcard-padding)',
                        position: 'relative',
                        boxShadow: '0 8px 20px var(--color-surface-subcard-shadow)'
                    }}
                >

                    {/* Item ID and Quantity Fields - Same Row */}
                    <div className="grid grid-cols-2 gap-8 px-3">
                        {/* Item ID Field with Lock and Dropdown */}
                        <div className="flex-1 min-w-0">
                            <h1 className="font-outfit font-medium pb-0.5 text-text" style={{ fontSize: '16px' }}>
                                Item ID
                            </h1>
                            <div className={[
                                "relative",
                                errorInputs[input.id] ? 'glow-error' : (focusedInputs[input.id] ? 'glow-accent' : '')
                            ].join(' ')}>
                                <input
                                    type="text"
                                    placeholder={input.isIdLocked ? "Type to search..." : "e.g., Wood_Oak"}
                                    value={input.isIdLocked ? (searchTerms[input.id] !== undefined ? searchTerms[input.id] : input.itemId) : input.itemId}
                                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                        const term = e.target.value;
                                        if (input.isIdLocked) {
                                            setSearchTerms(prev => ({ ...prev, [input.id]: term }));
                                        } else {
                                            updateInput(input.id, 'itemId', term);
                                        }
                                    }}
                                    onFocus={() => {
                                        setFocusedInputs(prev => ({ ...prev, [input.id]: true }));
                                        setErrorInputs(prev => ({ ...prev, [input.id]: false }));
                                    }}
                                    onBlur={() => {
                                        setFocusedInputs(prev => ({ ...prev, [input.id]: false }));
                                        // Check if the field is locked and the current value is invalid
                                        if (input.isIdLocked) {
                                            // Check the search term if it exists, otherwise check itemId
                                            const currentValue = searchTerms[input.id] !== undefined ? searchTerms[input.id] : input.itemId;
                                            if (currentValue) {
                                                const isValid = allItemsData.some(item => item.id === currentValue);
                                                setErrorInputs(prev => ({ ...prev, [input.id]: !isValid }));
                                            } else {
                                                // Clear error if field is empty
                                                setErrorInputs(prev => ({ ...prev, [input.id]: false }));
                                            }
                                        }
                                    }}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter' && input.isIdLocked) {
                                            e.preventDefault();
                                            const filtered = getFilteredItems(input.id);
                                            if (filtered.length > 0) {
                                                handleItemSelection(input.id, filtered[0].id);
                                                setErrorInputs(prev => ({ ...prev, [input.id]: false }));
                                                // Blur the input to close dropdown
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }
                                    }}
                                    className="font-inter font-normal w-full outline-none"
                                    style={{
                                        fontSize: '16px',
                                        paddingLeft: '1.25em',
                                        paddingRight: '3em',
                                        paddingTop: '0.50em',
                                        paddingBottom: '0.50em',
                                        borderRadius: '0.35em',
                                        border: errorInputs[input.id] ? '1px solid var(--color-error)' : (focusedInputs[input.id] ? '1px solid var(--color-accent)' : '1px solid var(--color-input-border)'),
                                        background: errorInputs[input.id] 
                                            ? 'linear-gradient(315deg, var(--color-error-bg-gradient-start) 0%, var(--color-error-bg-gradient-end) 100%)'
                                            : (focusedInputs[input.id] ? 'linear-gradient(315deg, var(--color-active-bg-gradient-start) 0%, var(--color-active-bg-gradient-end) 100%)' : 'linear-gradient(315deg, var(--color-component-bg-gradient-start) 0%, var(--color-component-bg-gradient-end) 100%)'),
                                        color: 'var(--color-text)',
                                    }}
                                />
                                <button
                                    onClick={() => toggleIdLock(input.id)}
                                    className="absolute transition-colors"
                                    style={{
                                        right: '0.75em',
                                        top: '50%',
                                        transform: 'translateY(-50%)',
                                        color: input.isIdLocked ? 'var(--color-accent)' : '#E8EBF0',
                                    }}
                                    type="button"
                                >
                                    {input.isIdLocked ? <MdLock size={20} /> : <MdLockOpen size={20} />}
                                </button>
                                {input.isIdLocked && !errorInputs[input.id] && focusedInputs[input.id] && searchTerms[input.id] !== undefined && searchTerms[input.id] !== '' && (
                                    <div
                                        className="absolute w-full mt-1 max-h-60 overflow-y-auto z-10 border-2 border-surface-2 rounded-md"
                                        style={{
                                            backgroundColor: 'var(--color-surface-card-bg-dark)',
                                        }}
                                    >
                                        {getFilteredItems(input.id).length > 0 ? (
                                            getFilteredItems(input.id).map(item => (
                                                <div
                                                    key={item.id}
                                                    onMouseDown={(e) => {
                                                        e.preventDefault();
                                                        handleItemSelection(input.id, item.id);
                                                        setErrorInputs(prev => ({ ...prev, [input.id]: false }));
                                                    }}
                                                    className="cursor-pointer hover:bg-surface-2 transition-colors px-4 py-2"
                                                >
                                                    <span style={{ color: 'var(--color-text)' }}>{item.name}</span>
                                                    <span style={{ color: 'var(--color-accent)', opacity: 0.6, marginLeft: '0.5em' }}>ID: {item.id}</span>
                                                </div>
                                            ))
                                        ) : (
                                            <div className="px-4 py-2 text-text/60">No items found</div>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Quantity Field */}
                        <TextField
                            title="Quantity"
                            placeholderText="e.g., 1"
                            type="number"
                            value={input.quantity}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateInput(input.id, 'quantity', e.target.value)}
                        />
                    </div>
                </div>
            ))}
            </div>
        </div>
    );
};

export default RecipeInputs;
