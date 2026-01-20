import React from 'react';
import type { ItemFormData } from '../types';
import TextField from '../../../../../components/TextField';
import FileDropZone from '../../../../../components/FileDropZone';

type AssetsSectionProps = {
    modelPath: string;
    texturePath: string;
    iconPath: string;
    playerAnimationsId: string;
    onInputChange: (field: keyof ItemFormData, value: any) => void;
};

const AssetsSection: React.FC<AssetsSectionProps> = ({
    modelPath,
    texturePath,
    iconPath,
    playerAnimationsId,
    onInputChange,
}) => {
    return (
        <>
            {/* Row 1: Model File | Texture File */}
            <div className="flex gap-2">
                <FileDropZone
                    title="Model File"
                    onFileSelected={(path, fileName) => onInputChange('modelPath', path)}
                    acceptedFileTypes=".model,.fbx,.gltf,.glb,.obj"
                    placeholder="Drag model file here"
                    selectedPath={modelPath}
                />
                <FileDropZone
                    title="Texture File"
                    onFileSelected={(path, fileName) => onInputChange('texturePath', path)}
                    acceptedFileTypes="image/*,.png,.jpg,.jpeg,.webp"
                    placeholder="Drag texture file here"
                    selectedPath={texturePath}
                />
            </div>
            {/* Row 2: Icon File (spans 2 rows) | Player Animations ID / Drop on Death */}
            <div className="grid grid-cols-2 gap-2" style={{ gridTemplateRows: 'auto auto' }}>
                {/* Left: Icon File */}
                <div className="row-span-2">
                    <FileDropZone
                        title="Icon File"
                        onFileSelected={(path, fileName) => onInputChange('iconPath', path)}
                        acceptedFileTypes="image/*,.png,.jpg,.jpeg,.webp"
                        placeholder="Drag icon file here"
                        selectedPath={iconPath}
                    />
                </div>
                {/* Right Top: Player Animations ID */}
                <div>
                    <TextField
                        title="Player Animations ID"
                        placeholderText="e.g., Item"
                        type="text"
                    />
                </div>
            </div>
        </>
    );
};

export default AssetsSection;
