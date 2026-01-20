import React from 'react';

type FieldLabelProps = {
    label: string;
    required?: boolean;
    information?: string;
    isActive?: boolean;
    fontSize?: number;
};

const FieldLabel: React.FC<FieldLabelProps> = ({
    label,
    required = false,
    information,
    isActive = false,
    fontSize = 16,
}) => {
    return (
        <div className="flex items-center justify-between gap-2 pb-0.5">
            <h1
                className={[
                    'font-outfit font-medium',
                    'transition-colors duration-100',
                    isActive ? 'text-accent' : 'text-text',
                ].join(' ')}
                style={{ fontSize: `${fontSize}px` }}
            >
                {label}
                {required && (
                    <span style={{ color: 'var(--color-accent)', marginLeft: '0.25em' }}>*</span>
                )}
            </h1>
            {information && information.trim() !== '' && (
                <button
                    type="button"
                    className="flex items-center justify-center rounded-full transition-colors duration-150 shrink-0"
                    style={{
                        width: '18px',
                        height: '18px',
                        border: '1.5px solid var(--color-text)',
                        color: 'var(--color-text)',
                        backgroundColor: 'transparent',
                        fontSize: '12px',
                        fontWeight: 600,
                        fontFamily: 'var(--font-inter)',
                        opacity: 0.7,
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.opacity = '1';
                        e.currentTarget.style.borderColor = 'var(--color-accent)';
                        e.currentTarget.style.color = 'var(--color-accent)';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.opacity = '0.7';
                        e.currentTarget.style.borderColor = 'var(--color-text)';
                        e.currentTarget.style.color = 'var(--color-text)';
                    }}
                    title={information}
                >
                    i
                </button>
            )}
        </div>
    );
};

export default FieldLabel;
