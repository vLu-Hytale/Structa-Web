import React from 'react';
import type { ItemFormData } from '../types';
import TextField from '../../../../../components/TextField';

type BasicInformationSectionProps = {
    itemName: string;
    categories: string;
    resourceTypeId: string;
    dropOnDeath: boolean;
    onInputChange: (field: keyof ItemFormData, value: any) => void;
};

const BasicInformationSection: React.FC<BasicInformationSectionProps> = ({
    itemName,
    categories,
    resourceTypeId,
    dropOnDeath,
    onInputChange,
}) => {
    return (
        <>
            <div className="grid grid-cols-2 gap-2">
                {/* Row 1: Item Name | Categories */}
                <div>
                    <TextField
                        title="Item Name (Translation Key)"
                        placeholderText="e.g., server.items.Ingredient_Bar_Iron.name"
                        type="text"
                        textSize={16}
                    />
                </div>
                <div>
                    <TextField
                        title="Categories"
                        placeholderText="e.g., Items"
                        type="text"
                        textSize={16}
                    />
                </div>
                {/* Row 2: Resource Type ID | Drop on Death */}
                <div>
                    <TextField
                        title="Resource Type ID"
                        placeholderText="e.g., Metal_Bars"
                        type="text"
                        textSize={16}
                    />
                </div>
                <div className="flex items-center space-x-2 px-3 py-2 self-stretch pt-3">
                    <input
                        type="checkbox"
                        id="dropOnDeath"
                        checked={dropOnDeath}
                        onChange={(e) => onInputChange('dropOnDeath', e.target.checked)}
                        className="w-5 h-5 cursor-pointer"
                    />
                    <label htmlFor="dropOnDeath" className="cursor-pointer text-text">
                        Drop on Death
                    </label>
                </div>
            </div>
        </>
    );
};

export default BasicInformationSection;
