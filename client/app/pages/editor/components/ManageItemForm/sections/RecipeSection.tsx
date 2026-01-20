import React, { useState, useEffect } from 'react';
import type { ItemFormData } from '../types';
import TextField from '../../../../../components/TextField';
import TextButton from '../../../../../components/TextButton';
import RecipeInputs from '../../../../../components/RecipeInputs';
import { WorkbenchDropdown } from '../../../../../components/DynamicDropdown';
import type { WorkbenchSelection, WorkbenchData } from '../../../../../components/DynamicDropdown';
import workbenchDataJson from '../../../../../assets/workbench-types-and-tiers.json';
import SectionBox from '../components/SectionBox';

type RecipeSectionProps = {
    recipeOutputQuantity: string;
    recipeTimeSeconds: string;
    onInputChange: (field: keyof ItemFormData, value: any) => void;
};

const RecipeSection: React.FC<RecipeSectionProps> = ({
    recipeOutputQuantity,
    recipeTimeSeconds,
    onInputChange,
}) => {
    const [workbenchSelection, setWorkbenchSelection] = useState<WorkbenchSelection | null>(null);
    const [recipeInputs, setRecipeInputs] = useState<Array<{
        id: string;
        itemId: string;
        itemName: string;
        quantity: string;
        isIdLocked: boolean;
    }>>([{
        id: `input-${Date.now()}`,
        itemId: '',
        itemName: '',
        quantity: '1',
        isIdLocked: true,
    }]);
    const workbenchData = workbenchDataJson as WorkbenchData;

    const addRecipeInput = () => {
        const newInput = {
            id: `input-${Date.now()}`,
            itemId: '',
            itemName: '',
            quantity: '1',
            isIdLocked: true,
        };
        setRecipeInputs([...recipeInputs, newInput]);
    };

    return (
        <>
            <SectionBox 
                title="CRAFTING INPUTS"
                headerAction={
                    <TextButton
                        text="Add Input"
                        variant="subtle"
                        accentColor="yellow"
                        clickFunction={addRecipeInput}
                        disabledAfterClick={false}
                        stretch={false}
                        textSize={14}
                    />
                }
            >

                <RecipeInputs value={recipeInputs} onChange={setRecipeInputs} onAddInput={addRecipeInput} />

            </SectionBox>

            <SectionBox title="WORKBENCH REQUIREMENTS">

                <WorkbenchDropdown
                    workbenchData={workbenchData}
                    value={workbenchSelection}
                    onChange={setWorkbenchSelection}
                />

            </SectionBox>

            <SectionBox title="OTHER">

                    <div className="flex gap-8">
                        <TextField
                            title="Output Quantity"
                            placeholderText="e.g., 1"
                            type="number"
                            textSize={16}
                            value={recipeOutputQuantity}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => onInputChange('recipeOutputQuantity', e.target.value)}
                        />
                        <TextField
                            title="Time (Seconds)"
                            placeholderText="e.g., 14"
                            type="number"
                            textSize={16}
                            value={recipeTimeSeconds}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => onInputChange('recipeTimeSeconds', e.target.value)}
                        />
                    </div>
                    
            </SectionBox>
        </>
    );
};

export default RecipeSection;
