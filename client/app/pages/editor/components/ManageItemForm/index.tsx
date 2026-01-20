import React, { useState } from 'react';
import type { ItemFormData } from './types';
import EditorForm from '../EditorForm';
import TextButton from '../../../../components/TextButton';
import FormSection from './FormSection';
import BasicInformationSection from './sections/BasicInformationSection';
import AssetsSection from './sections/AssetsSection';
import RecipeSection from './sections/RecipeSection';
import AdvancedSection from './sections/AdvancedSection';
import { DEFAULT_FORM_DATA, DEFAULT_SECTIONS } from './types';

type ManageItemFormProps = {
    onClose?: () => void;
};

const ManageItemForm: React.FC<ManageItemFormProps> = ({ onClose }) => {
    const [formData, setFormData] = useState<ItemFormData>(DEFAULT_FORM_DATA);
    const [expandedSections, setExpandedSections] = useState(DEFAULT_SECTIONS);

    const handleInputChange = (field: keyof ItemFormData, value: any) => {
        setFormData(prev => ({
            ...prev,
            [field]: value,
        }));
    };

    const toggleSection = (section: keyof typeof expandedSections) => {
        setExpandedSections(prev => ({
            ...prev,
            [section]: !prev[section],
        }));
    };

    const handleSave = () => {
        console.log('Form Data:', formData);
        // TODO: Send to server/parse to JSON
    };

    const handleCancel = () => {
        onClose?.();
    };

    return (
        <EditorForm>
            <div className="space-y-4">
                {/* BASIC INFORMATION */}
                <FormSection
                    title="Basic Information"
                    isExpanded={expandedSections.basic}
                    onToggle={() => toggleSection('basic')}
                >
                    <BasicInformationSection
                        itemName={formData.itemName}
                        categories={formData.categories}
                        resourceTypeId={formData.resourceTypeId}
                        dropOnDeath={formData.dropOnDeath}
                        onInputChange={handleInputChange}
                    />
                </FormSection>

                {/* ASSETS & VISUALS */}
                <FormSection
                    title="Assets & Visuals"
                    isExpanded={expandedSections.assets}
                    onToggle={() => toggleSection('assets')}
                >
                    <AssetsSection
                        modelPath={formData.modelPath}
                        texturePath={formData.texturePath}
                        iconPath={formData.iconPath}
                        playerAnimationsId={formData.playerAnimationsId}
                        onInputChange={handleInputChange}
                    />
                </FormSection>

                {/* RECIPE SETTINGS */}
                <FormSection
                    title="Recipe Settings"
                    isExpanded={expandedSections.recipe}
                    onToggle={() => toggleSection('recipe')}
                >
                    <RecipeSection
                        recipeOutputQuantity={formData.recipeOutputQuantity}
                        recipeTimeSeconds={formData.recipeTimeSeconds}
                        onInputChange={handleInputChange}
                    />
                </FormSection>

                {/* ADVANCED SETTINGS */}
                <FormSection
                    title="Advanced Settings"
                    isExpanded={expandedSections.advanced}
                    onToggle={() => toggleSection('advanced')}
                >
                    <AdvancedSection
                        itemSoundSetId={formData.itemSoundSetId}
                        onInputChange={handleInputChange}
                    />
                </FormSection>

                {/* ACTION BUTTONS */}
                <div className="flex gap-3 justify-end pt-4 border-t border-accent/20">
                    <TextButton
                        text="Cancel"
                        backgroundColor="bg-button-bg"
                        textColor="text-accent"
                        borderColor="border-accent"
                        clickFunction={handleCancel}
                        disabledAfterClick={false}
                        stretch={false}
                    />
                    <TextButton
                        text="Save Item"
                        backgroundColor="bg-accent"
                        textColor="text-white"
                        borderColor="border-accent"
                        clickFunction={handleSave}
                        disabledAfterClick={false}
                        stretch={false}
                    />
                </div>
            </div>
        </EditorForm>
    );
};

export default ManageItemForm;
