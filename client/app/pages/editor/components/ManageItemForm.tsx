import React, { useState } from 'react';
import type { ItemFormData } from './ManageItemForm/types';
import type { SectionKey } from './ManageItemForm/config';
import EditorForm from './EditorForm';
import TextButton from '../../../components/TextButton';
import BasicInformationSection from './ManageItemForm/sections/BasicInformationSection';
import AssetsSection from './ManageItemForm/sections/AssetsSection';
import RecipeSection from './ManageItemForm/sections/RecipeSection';
import AdvancedSection from './ManageItemForm/sections/AdvancedSection';
import SectionNavButton from './ManageItemForm/components/SectionNavButton';
import { DEFAULT_FORM_DATA } from './ManageItemForm/types';
import { NAV_BUTTONS } from './ManageItemForm/config';

type ManageItemFormProps = {
    onClose?: () => void;
};

const ManageItemForm: React.FC<ManageItemFormProps> = ({ onClose }) => {
    const [formData, setFormData] = useState<ItemFormData>(DEFAULT_FORM_DATA);
    const [activeSection, setActiveSection] = useState<SectionKey>('basic');
    const [isOpen, setIsOpen] = useState(true);

    const handleInputChange = (field: keyof ItemFormData, value: any) => {
        setFormData(prev => ({
            ...prev,
            [field]: value,
        }));
    };

    const changeSection = (section: SectionKey) => {
        setActiveSection(section);
    };

    const renderActiveSection = () => {
        switch (activeSection) {
            case 'basic':
                return (
                    <BasicInformationSection
                        itemName={formData.itemName}
                        categories={formData.categories}
                        resourceTypeId={formData.resourceTypeId}
                        onInputChange={handleInputChange}
                        dropOnDeath={formData.dropOnDeath}
                    />
                );
            case 'assets':
                return (
                    <AssetsSection
                        modelPath={formData.modelPath}
                        texturePath={formData.texturePath}
                        iconPath={formData.iconPath}
                        playerAnimationsId={formData.playerAnimationsId}
                        onInputChange={handleInputChange}
                    />
                );
            case 'recipe':
                return (
                    <RecipeSection
                        recipeOutputQuantity={formData.recipeOutputQuantity}
                        recipeTimeSeconds={formData.recipeTimeSeconds}
                        onInputChange={handleInputChange}
                    />
                );
            case 'advanced':
                return (
                    <AdvancedSection
                        itemSoundSetId={formData.itemSoundSetId}
                        onInputChange={handleInputChange}
                    />
                );
            default:
                return null;
        }
    };

    const handleSave = () => {
        console.log('Form Data:', formData);
        // TODO: Send to server/parse to JSON
    };

    const handleCancel = () => {
        setIsOpen(false);
        onClose?.();
    };

    return (
        <EditorForm isOpen={isOpen}>
            <div className="h-full w-full flex flex-col">
                {/* Top Bar */}
                <div
                    className="shrink-0 w-full flex items-center justify-between px-8 py-4"
                    style={{
                        background: 'linear-gradient(315deg, var(--color-main-bg-gradient-start) 0%, var(--color-main-bg-gradient-mid1) 33%, var(--color-main-bg-gradient-mid2) 66%, var(--color-main-bg-gradient-end) 100%)',
                        borderBottom: '1px solid #1A2332',
                    }}
                >
                    {/* Title */}
                    <h2 className="text-[40px] font-bold text-text" style={{ fontFamily: 'var(--font-outfit)' }}>
                        Item Editor<span style={{ color: 'var(--color-accent-secondary)', fontSize: '40px' }}>.</span>
                    </h2>

                    {/* Action Buttons */}
                    <div className="flex gap-3">
                        <TextButton
                            text="Cancel"
                            variant="subtle"
                            accentColor="yellow"
                            clickFunction={handleCancel}
                            disabledAfterClick={false}
                            stretch={false}
                            textSize={16}
                        />
                        <TextButton
                            text="Save Item"
                            variant="subtle"
                            accentColor="blue"
                            clickFunction={handleSave}
                            disabledAfterClick={false}
                            stretch={false}
                            textSize={16}
                        />
                    </div>
                </div>

                <div className="flex-1 flex overflow-hidden">
                    {/* LAYOUT: Sidebar nav + content */}
                    {/* Sidebar (13% width) */}
                    <div
                        className="shrink-0 h-full flex flex-col gap-2"
                        style={{
                            width: '13%',
                            background: 'linear-gradient(315deg, var(--color-main-bg-gradient-start) 0%, var(--color-main-bg-gradient-mid1) 33%, var(--color-main-bg-gradient-mid2) 66%, var(--color-main-bg-gradient-end) 100%)',
                            color: 'var(--color-text)',
                            borderRight: '1px solid #1A2332',
                        }}
                    >
                        <div className="px-5 py-5 flex flex-col gap-2 h-full">
                            {/* Nav buttons */}
                            {NAV_BUTTONS.map((btn, index) => (
                                <SectionNavButton
                                    key={btn.key}
                                    label={btn.label}
                                    isActive={activeSection === btn.key}
                                    onClick={() => changeSection(btn.key)}
                                    stepNumber={index + 1}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Content */}
                    <div
                        className="flex-1 overflow-auto transition-colors duration-200"
                        style={{ 
                            background: 'linear-gradient(315deg, var(--color-main-bg-gradient-start) 0%, var(--color-main-bg-gradient-mid1) 33%, var(--color-main-bg-gradient-mid2) 66%, var(--color-main-bg-gradient-end) 100%)',
                        } as React.CSSProperties}
                    >
                        <div className="px-8 py-6">
                            {renderActiveSection()}
                        </div>
                    </div>
                </div>
            </div>
        </EditorForm>
    );
};

export default ManageItemForm;
