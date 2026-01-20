import React, { useState } from 'react';

type SectionNavButtonProps = {
    label: string;
    isActive: boolean;
    onClick: () => void;
    stepNumber: number;
};

const SectionNavButton: React.FC<SectionNavButtonProps> = ({ label, isActive, onClick, stepNumber }) => {
    const [isHovered, setIsHovered] = useState(false);
    
    return (
        <button
            onClick={onClick}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="group flex items-center gap-3 rounded-lg transition-all duration-150 relative"
            style={{
                paddingTop: '10px',
                paddingBottom: '10px',
                paddingLeft: '14px',
                paddingRight: '14px',
                backgroundColor: (isActive || isHovered) ? 'var(--color-surface-subcard-bg)' : 'transparent',
                border: (isActive || isHovered) ? '1px solid var(--color-surface-subcard-border)' : '1px solid transparent',
                color: isActive ? 'var(--color-text)' : 'var(--color-text)',
                opacity: isActive ? 1 : 0.85,
                fontFamily: 'var(--font-inter)',
                fontWeight: isActive ? 575 : 500,
                boxShadow: isHovered && !isActive ? '0 2px 8px var(--color-surface-subcard-shadow)' : 'none',
            }}
        >
            {/* Left accent rail for active state */}
            {isActive && (
                <div
                    style={{
                        position: 'absolute',
                        left: 0,
                        top: '8px',
                        bottom: '8px',
                        width: '3px',
                        backgroundColor: 'var(--color-accent)',
                        borderRadius: '0 2px 2px 0',
                    }}
                />
            )}
            
            {/* Step number badge */}
            <div
                className="flex items-center justify-center rounded-full font-bold transition-all duration-150"
                style={{
                    width: '24px',
                    height: '24px',
                    backgroundColor: isActive ? 'var(--color-accent)' : 'transparent',
                    border: isActive ? 'none' : '1.5px solid var(--color-surface-field-border)',
                    color: isActive ? '#0d1218' : 'var(--color-text)',
                    fontSize: '12px',
                    opacity: isActive ? 1 : 0.7,
                }}
            >
                {stepNumber}
            </div>
            <span className="overflow-hidden whitespace-nowrap flex-1 text-left">{label}</span>
        </button>
    );
};

export default SectionNavButton;
