import React from 'react';

type FormProps = {
    children: React.ReactNode;
    isOpen?: boolean;
};

const EditorForm: React.FC<FormProps> = ({ children, isOpen = true }) => {

    return (
        <>
            {/* Sliding Panel - Full Width */}
            {isOpen && (
            <div
                className="fixed top-0 bottom-0 right-0 left-0 flex flex-col bg-bg"
            >
                <div className="flex-1 overflow-hidden">
                    {children}
                </div>
            </div>
            )}
        </>
    );
};

export default EditorForm;
