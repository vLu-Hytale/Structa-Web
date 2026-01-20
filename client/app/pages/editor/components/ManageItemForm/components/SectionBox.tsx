import React from 'react';

type SectionBoxProps = {
    title: string;
    children: React.ReactNode;
    headerAction?: React.ReactNode;
};

const SectionBox: React.FC<SectionBoxProps> = ({ title, children, headerAction }) => {
    return (
        <div 
            style={{
                background: 'var(--color-surface-card-bg)',
                border: '1px solid var(--color-surface-card-border)',
                borderRadius: '0.5rem',
                padding: 'var(--spacing-card-padding)',
                boxShadow: '0 12px 30px var(--color-surface-card-shadow)',
                marginBottom: 'var(--spacing-section-gap)'
            }}
        >
            <div 
                style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: 'var(--spacing-header-gap)',
                }}
            >
                <h2 
                    className="text-text font-arimo"
                    style={{
                        fontSize: 'var(--font-size-section-title)',
                        fontWeight: 'var(--font-weight-section-title)',
                        paddingTop: '0.5rem',
                        paddingBottom: '0.5rem'
                    }}
                >
                    {title}
                </h2>
                {headerAction && 
                    <div>{headerAction}</div>
                }
            </div>
            {children}
        </div>
    );
};

export default SectionBox;
