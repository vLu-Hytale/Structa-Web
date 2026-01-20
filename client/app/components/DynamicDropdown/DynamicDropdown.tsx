import React, { useState } from 'react';
import type { DynamicDropdownConfig, DynamicDropdownState, DynamicField } from './types';
import TextField from '../TextField';
import FieldLabel from '../FieldLabel';
import { MdLock, MdLockOpen } from 'react-icons/md';

// Styles for dropdown options
const optionStyles = `
  select option {
    background-color: var(--color-dropdown-option-bg);
    color: var(--color-text);
  }
`;

type DropdownMode = 'standard' | 'search';

type DynamicDropdownProps = {
    config: DynamicDropdownConfig;
    value: DynamicDropdownState;
    onChange: (state: DynamicDropdownState) => void;
    required?: boolean;
    information?: string;
    mode?: DropdownMode;
    searchData?: Array<{ id: string; name: string }>;
    allowLock?: boolean;
    validateValue?: (value: string) => boolean;
};

const DynamicDropdown: React.FC<DynamicDropdownProps> = ({ 
    config, 
    value, 
    onChange, 
    required = true, 
    information,
    mode = 'standard',
    searchData = [],
    allowLock = false,
    validateValue
}) => {
    const selectedOption = config.options.find(opt => opt.value === value.selectedOption);
    const conditionalFields = selectedOption?.fields || [];

    const [isMainFocused, setIsMainFocused] = useState(false);
    const [activeFields, setActiveFields] = useState<Record<string, boolean>>({});
    const [isMainLocked, setIsMainLocked] = useState(true);
    const [fieldLocks, setFieldLocks] = useState<Record<string, boolean>>({});
    const [mainSearchTerm, setMainSearchTerm] = useState('');
    const [fieldSearchTerms, setFieldSearchTerms] = useState<Record<string, string>>({});
    const [hasMainError, setHasMainError] = useState(false);
    const [fieldErrors, setFieldErrors] = useState<Record<string, boolean>>({});

    const isMainActive = isMainFocused;

    const handleSelectChange = (newValue: string) => {
        onChange({
            selectedOption: newValue,
            fieldValues: {},
        });
        setIsMainFocused(false);
        setMainSearchTerm('');
        setHasMainError(false);
    };

    const handleFieldChange = (fieldName: string, fieldValue: string) => {
        onChange({
            selectedOption: value.selectedOption,
            fieldValues: {
                ...value.fieldValues,
                [fieldName]: fieldValue,
            },
        });
        setActiveFields(prev => ({ ...prev, [fieldName]: false }));
        setFieldSearchTerms(prev => {
            const newTerms = { ...prev };
            delete newTerms[fieldName];
            return newTerms;
        });
        setFieldErrors(prev => ({ ...prev, [fieldName]: false }));
    };

    const handleMainLockToggle = () => {
        const newLockedState = !isMainLocked;
        setIsMainLocked(newLockedState);
        
        if (!newLockedState) {
            setHasMainError(false);
        } else if (value.selectedOption) {
            const isValid = mode === 'search' 
                ? searchData.some(item => item.id === value.selectedOption)
                : config.options.some(opt => opt.value === value.selectedOption);
            const customValidation = validateValue ? validateValue(value.selectedOption) : true;
            setHasMainError(!isValid || !customValidation);
        }
    };

    const handleFieldLockToggle = (fieldName: string, field: DynamicField) => {
        const currentLock = fieldLocks[fieldName] ?? true;
        const newLockedState = !currentLock;
        setFieldLocks(prev => ({ ...prev, [fieldName]: newLockedState }));
        
        if (!newLockedState) {
            setFieldErrors(prev => ({ ...prev, [fieldName]: false }));
        } else if (value.fieldValues[fieldName]) {
            const fieldValue = value.fieldValues[fieldName];
            const isValid = field.options?.some(opt => opt.value === fieldValue) ?? true;
            setFieldErrors(prev => ({ ...prev, [fieldName]: !isValid }));
        }
    };

    const validateMainField = () => {
        if (!isMainLocked) return;
        
        const currentValue = mainSearchTerm || value.selectedOption;
        if (!currentValue) {
            setHasMainError(false);
            return;
        }

        const isValid = mode === 'search'
            ? searchData.some(item => item.id === currentValue)
            : config.options.some(opt => opt.value === currentValue);
        const customValidation = validateValue ? validateValue(currentValue) : true;
        setHasMainError(!isValid || !customValidation);
    };

    const validateConditionalField = (fieldName: string, field: DynamicField) => {
        const isLocked = fieldLocks[fieldName] ?? true;
        if (!isLocked) return;

        const currentValue = fieldSearchTerms[fieldName] !== undefined 
            ? fieldSearchTerms[fieldName] 
            : value.fieldValues[fieldName];
        
        if (!currentValue) {
            setFieldErrors(prev => ({ ...prev, [fieldName]: false }));
            return;
        }

        const isValid = field.options?.some(opt => opt.value === currentValue) ?? true;
        setFieldErrors(prev => ({ ...prev, [fieldName]: !isValid }));
    };

    const getFilteredOptions = (searchTerm: string) => {
        if (!searchTerm) return mode === 'search' ? searchData : config.options.map(opt => ({ id: opt.value, name: opt.label }));
        
        if (mode === 'search') {
            return searchData.filter(item =>
                item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                item.id.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }
        
        return config.options
            .filter(opt => 
                opt.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
                opt.value.toLowerCase().includes(searchTerm.toLowerCase())
            )
            .map(opt => ({ id: opt.value, name: opt.label }));
    };

    const getFilteredFieldOptions = (field: DynamicField, searchTerm: string) => {
        if (!field.options) return [];
        if (!searchTerm) return field.options.map(opt => ({ id: opt.value, name: opt.label }));
        
        return field.options
            .filter(opt =>
                opt.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
                opt.value.toLowerCase().includes(searchTerm.toLowerCase())
            )
            .map(opt => ({ id: opt.value, name: opt.label }));
    };

    const handleMainInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const term = e.target.value;
        if (isMainLocked && mode === 'search') {
            setMainSearchTerm(term);
        } else if (!isMainLocked) {
            onChange({
                selectedOption: term,
                fieldValues: value.fieldValues,
            });
        }
    };

    const handleMainInputFocus = () => {
        setIsMainFocused(true);
        setHasMainError(false);
    };

    const handleMainInputBlur = () => {
        setIsMainFocused(false);
        validateMainField();
    };

    const handleMainInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter' && isMainLocked && mode === 'search') {
            e.preventDefault();
            const filtered = getFilteredOptions(mainSearchTerm);
            if (filtered.length > 0) {
                handleSelectChange(filtered[0].id);
                (e.target as HTMLInputElement).blur();
            }
        }
    };

    const handleFieldInputChange = (fieldName: string, e: React.ChangeEvent<HTMLInputElement>) => {
        const term = e.target.value;
        const isLocked = fieldLocks[fieldName] ?? true;
        
        if (isLocked) {
            setFieldSearchTerms(prev => ({ ...prev, [fieldName]: term }));
        } else {
            onChange({
                selectedOption: value.selectedOption,
                fieldValues: {
                    ...value.fieldValues,
                    [fieldName]: term,
                },
            });
        }
    };

    const handleFieldInputFocus = (fieldName: string) => {
        setActiveFields(prev => ({ ...prev, [fieldName]: true }));
        setFieldErrors(prev => ({ ...prev, [fieldName]: false }));
    };

    const handleFieldInputBlur = (fieldName: string, field: DynamicField) => {
        setActiveFields(prev => ({ ...prev, [fieldName]: false }));
        validateConditionalField(fieldName, field);
    };

    const handleFieldInputKeyDown = (fieldName: string, field: DynamicField, e: React.KeyboardEvent<HTMLInputElement>) => {
        const isLocked = fieldLocks[fieldName] ?? true;
        if (e.key === 'Enter' && isLocked) {
            e.preventDefault();
            const searchTerm = fieldSearchTerms[fieldName] || '';
            const filtered = getFilteredFieldOptions(field, searchTerm);
            if (filtered.length > 0) {
                handleFieldChange(fieldName, filtered[0].id);
                (e.target as HTMLInputElement).blur();
            }
        }
    };

    const handleMainOptionClick = (optionValue: string) => {
        handleSelectChange(optionValue);
    };

    const handleFieldOptionClick = (fieldName: string, optionValue: string) => {
        handleFieldChange(fieldName, optionValue);
    };

    const renderField = (field: DynamicField) => {
        if (field.type === 'dropdown' && field.options) {
            const isActive = !!activeFields[field.name];
            const isLocked = fieldLocks[field.name] ?? true;
            const hasError = fieldErrors[field.name] ?? false;
            const currentValue = value.fieldValues[field.name] || '';
            const searchTerm = fieldSearchTerms[field.name] || '';
            const selectedOpt = field.options.find(opt => opt.value === currentValue);
            const displayValue = isLocked && searchTerm ? searchTerm : (selectedOpt?.label || currentValue || '');
            
            return (
                <div key={field.name} className="flex-1 min-w-0">
                    <FieldLabel
                        label={field.label}
                        required={false}
                        isActive={isActive}
                        fontSize={16}
                    />
                    <div className={[
                        "relative",
                        hasError ? 'glow-error' : (isActive ? 'glow-accent' : '')
                    ].join(' ')}>
                        <input
                            type="text"
                            placeholder={isLocked ? field.placeholder || 'Type to search...' : field.placeholder || 'Enter value...'}
                            value={displayValue}
                            readOnly={isLocked && !allowLock}
                            onChange={(e) => handleFieldInputChange(field.name, e)}
                            onFocus={() => handleFieldInputFocus(field.name)}
                            onBlur={() => handleFieldInputBlur(field.name, field)}
                            onKeyDown={(e) => handleFieldInputKeyDown(field.name, field, e)}
                            className="font-inter font-normal w-full outline-none cursor-pointer"
                            style={{
                                fontSize: '16px',
                                paddingLeft: '1.25em',
                                paddingRight: allowLock ? '3em' : '1.25em',
                                paddingTop: '0.50em',
                                paddingBottom: '0.50em',
                                borderRadius: '0.35em',
                                border: hasError 
                                    ? '1px solid var(--color-error)' 
                                    : (isActive ? '1px solid var(--color-accent)' : '1px solid var(--color-input-border)'),
                                background: hasError
                                    ? 'linear-gradient(315deg, var(--color-error-bg-gradient-start) 0%, var(--color-error-bg-gradient-end) 100%)'
                                    : (isActive ? 'linear-gradient(315deg, var(--color-active-bg-gradient-start) 0%, var(--color-active-bg-gradient-end) 100%)' : 'linear-gradient(315deg, var(--color-component-bg-gradient-start) 0%, var(--color-component-bg-gradient-end) 100%)'),
                                color: 'var(--color-text)',
                            }}
                        />
                        {allowLock && (
                            <button
                                type="button"
                                onMouseDown={() => handleFieldLockToggle(field.name, field)}
                                className="absolute transition-colors"
                                style={{
                                    right: '0.75em',
                                    top: '50%',
                                    transform: 'translateY(-50%)',
                                    color: isLocked ? 'var(--color-accent)' : 'var(--color-text)',
                                    fontSize: '1.25em',
                                    opacity: isLocked ? 1 : 0.5,
                                }}
                            >
                                {isLocked ? <MdLock /> : <MdLockOpen />}
                            </button>
                        )}
                        {isActive && isLocked && (
                            <div
                                className="absolute w-full mt-1 max-h-60 overflow-y-auto z-10 border-2 rounded-md"
                                style={{
                                    backgroundColor: 'var(--color-dropdown-option-bg)',
                                    borderColor: 'var(--color-input-border)',
                                }}
                            >
                                {getFilteredFieldOptions(field, searchTerm).map(opt => (
                                    <div
                                        key={opt.id}
                                        onMouseDown={() => handleFieldOptionClick(field.name, opt.id)}
                                        className="cursor-pointer hover:bg-surface-2 transition-colors px-4 py-2"
                                        style={{ color: 'var(--color-text)' }}
                                    >
                                        {opt.name}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            );
        }

        return (
            <TextField
                key={field.name}
                title={field.label}
                type={field.type}
                placeholderText={field.placeholder}
            />
        );
    };

    const getMainDisplayValue = () => {
        if (mode === 'search') {
            if (isMainLocked && mainSearchTerm) return mainSearchTerm;
            const item = searchData.find(item => item.id === value.selectedOption);
            return item ? item.name : value.selectedOption || '';
        }
        return selectedOption?.label || value.selectedOption || '';
    };

    return (
        <div className="flex-1 min-w-0">
            <style>{optionStyles}</style>
            {/* Main Dropdown */}
            <div className="flex-1 min-w-0">
                <FieldLabel
                    label={config.label}
                    required={required}
                    information={information}
                    isActive={isMainActive}
                    fontSize={16}
                />
                <div className={[
                    "relative",
                    hasMainError ? 'glow-error' : (isMainActive ? 'glow-accent' : '')
                ].join(' ')}>
                    <input
                        type="text"
                        placeholder={isMainLocked ? (config.placeholder || 'Type to search...') : (config.placeholder || 'Enter value...')}
                        value={getMainDisplayValue()}
                        readOnly={isMainLocked && !allowLock}
                        onChange={handleMainInputChange}
                        onFocus={handleMainInputFocus}
                        onBlur={handleMainInputBlur}
                        onKeyDown={handleMainInputKeyDown}
                        className="font-inter font-normal w-full outline-none"
                        style={{
                            fontSize: '16px',
                            paddingLeft: '1.25em',
                            paddingRight: allowLock ? '3em' : '1.25em',
                            paddingTop: '0.50em',
                            paddingBottom: '0.50em',
                            borderRadius: '0.35em',
                            border: hasMainError ? '2px solid #ff4444' : (isMainActive ? '1px solid var(--color-accent)' : '1px solid var(--color-input-border)'),
                            background: hasMainError 
                                ? 'linear-gradient(315deg, rgba(255, 68, 68, 0.1) 0%, rgba(255, 68, 68, 0.05) 100%)'
                                : (isMainActive 
                                    ? 'linear-gradient(315deg, var(--color-active-bg-gradient-start) 0%, var(--color-active-bg-gradient-end) 100%)' 
                                    : 'linear-gradient(315deg, var(--color-component-bg-gradient-start) 0%, var(--color-component-bg-gradient-end) 100%)'),
                            color: 'var(--color-text)',
                            cursor: isMainLocked ? 'pointer' : 'text',
                        }}
                    />
                    {allowLock && (
                        <button
                            type="button"
                            onMouseDown={handleMainLockToggle}
                            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-lg transition-colors"
                            style={{
                                color: isMainLocked ? 'var(--color-accent)' : 'var(--color-text-secondary)',
                                cursor: 'pointer',
                            }}
                        >
                            {isMainLocked ? <MdLock /> : <MdLockOpen />}
                        </button>
                    )}
                    {isMainActive && isMainLocked && (
                        <div
                            className="absolute w-full mt-1 max-h-60 overflow-y-auto z-10 border-2 rounded-md"
                            style={{
                                backgroundColor: 'var(--color-surface-card-bg-dark)',
                                borderColor: 'var(--color-input-border)',
                            }}
                        >
                            {getFilteredOptions(mainSearchTerm).map(opt => (
                                <div
                                    key={opt.id}
                                    onMouseDown={() => handleMainOptionClick(opt.id)}
                                    className="cursor-pointer hover:bg-surface-2 transition-colors px-4 py-2"
                                    style={{ color: 'var(--color-text)' }}
                                >
                                    {opt.name}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Conditional Fields */}
            {conditionalFields.length > 0 && (
                <div className="mt-2 grid grid-cols-2 gap-8">
                    {conditionalFields.map(field => renderField(field))}
                </div>
            )}
        </div>
    );
};

export default DynamicDropdown;
