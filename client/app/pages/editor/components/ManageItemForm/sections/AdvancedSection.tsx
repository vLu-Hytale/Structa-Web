import React from 'react';
import type { ItemFormData } from '../types';
import TextField from '../../../../../components/TextField';
import TodoPlaceholder from '../components/TodoPlaceholder';

type AdvancedSectionProps = {
    itemSoundSetId: string;
    onInputChange: (field: keyof ItemFormData, value: any) => void;
};

const AdvancedSection: React.FC<AdvancedSectionProps> = ({
    itemSoundSetId,
    onInputChange,
}) => {
    return (
        <>
            <TextField
                title="Item Sound Set ID"
                placeholderText="e.g., ISS_Items_Ingots"
                type="text"
                textSize={16}
            />

            <TodoPlaceholder 
                title="Icon Properties" 
                emoji="📐"
                description="TODO: 3D transform input component (Scale, Translation, Rotation)"
            />

            <TodoPlaceholder 
                title="Tags" 
                emoji="🏷️"
                description="TODO: Tag/chip input component for item type tags"
            />
        </>
    );
};

export default AdvancedSection;
