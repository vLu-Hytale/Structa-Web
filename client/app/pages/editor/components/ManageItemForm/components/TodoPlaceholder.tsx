import React from 'react';

type TodoPlaceholderProps = {
    title: string;
    emoji?: string;
    description?: string;
};

const TodoPlaceholder: React.FC<TodoPlaceholderProps> = ({ 
    title, 
    emoji = '⚙️',
    description = 'TODO: Feature coming soon' 
}) => {
    return (
        <div className="p-3 bg-accent/5 rounded border border-accent/20">
            <p className="text-accent text-sm font-bold mb-2">{emoji} {title}</p>
            <p className="text-accent/70 text-xs mb-3">{description}</p>
        </div>
    );
};

export default TodoPlaceholder;
