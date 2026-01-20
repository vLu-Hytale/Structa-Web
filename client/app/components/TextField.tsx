import { useState } from "react";
import type { DynamicFieldType } from "./DynamicDropdown";
import FieldLabel from "./FieldLabel";

type TextFieldProps = {
    placeholderText?: string;
    title: string;
    textSize?: number;
    type: EligibleTextFieldTypes | DynamicFieldType;
    value?: string;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    disabled?: boolean;
    required?: boolean;
    information?: string;
}

type EligibleTextFieldTypes = "password" | "text" | "email" | "number" | 
                              "checkbox" | "radio" | "file" | "submit"

const TextField: React.FC<TextFieldProps> = ({
    placeholderText = "",
    title,
    textSize = 16,
    type = "text",
    value,
    onChange,
    disabled = false,
    required = true,
    information,
}) => {

    const [isFocused, setIsFocused] = useState(false);

    const isActive = isFocused;

    const handleIncrement = () => {
        if (type === 'number' && onChange) {
            const currentValue = parseFloat(value || '0');
            const event = {
                target: { value: String(currentValue + 1) }
            } as React.ChangeEvent<HTMLInputElement>;
            onChange(event);
        }
    };

    const handleDecrement = () => {
        if (type === 'number' && onChange) {
            const currentValue = parseFloat(value || '1');
            if (currentValue > 1) {
                const event = {
                    target: { value: String(currentValue - 1) }
                } as React.ChangeEvent<HTMLInputElement>;
                onChange(event);
            }
        }
    };

    return (
        <div className="flex-1 min-w-0">
            {/* TITLE LABEL */}
            <FieldLabel
                label={title}
                required={required}
                information={information}
                isActive={isActive}
                fontSize={textSize}
            />

            {/* TEXTFIELD COMPONENT */}
            <div className={[
                type === 'number' ? 'number-input-wrapper' : '',
                isActive ? 'input-active' : ''
            ].join(' ')}>
                <input 
                    placeholder={placeholderText} 
                    type={type}
                    value={value}
                    onChange={onChange}
                    disabled={disabled}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    className={[
                        "font-inter font-normal",
                        "w-full",
                        "outline-none",
                        type === 'number' ? 'custom-number-input' : '',
                        isActive ? 'glow-accent' : '',
                    ].join(" ")}
                    style={{
                        fontSize: `${textSize}px`,
                        
                        paddingLeft: `1.25em`,
                        paddingRight: type === 'number' ? `3.5em` : `1.25em`,
                        paddingTop: `0.50em`,
                        paddingBottom: `0.50em`,

                        borderRadius: `0.35em`,
                        border: isActive ? '1px solid var(--color-accent)' : '1px solid var(--color-input-border)',
                        background: disabled 
                            ? 'linear-gradient(315deg, #0f1419 0%, #12171d 100%)'
                            : isActive ? 'linear-gradient(315deg, var(--color-active-bg-gradient-start) 0%, var(--color-active-bg-gradient-end) 100%)' : 'linear-gradient(315deg, var(--color-component-bg-gradient-start) 0%, var(--color-component-bg-gradient-end) 100%)',
                        opacity: disabled ? 0.6 : 1,
                        cursor: disabled ? 'not-allowed' : 'text',
                    }}
                />
                {type === 'number' && !disabled && (
                    <div className="spin-button-container">
                        <div className="spin-button" onClick={handleIncrement}>
                            ▲
                        </div>
                        <div className="spin-button" onClick={handleDecrement}>
                            ▼
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}

export default TextField;