export type ItemFormData = {
    itemName: string;
    categories: string;
    modelPath: string;
    texturePath: string;
    iconPath: string;
    playerAnimationsId: string;
    itemSoundSetId: string;
    dropOnDeath: boolean;
    resourceTypeId: string;
    recipeOutputQuantity: string;
    recipeTimeSeconds: string;
};

export const DEFAULT_FORM_DATA: ItemFormData = {
    itemName: '',
    categories: 'Items',
    modelPath: '',
    texturePath: '',
    iconPath: '',
    playerAnimationsId: 'Item',
    itemSoundSetId: '',
    dropOnDeath: true,
    resourceTypeId: '',
    recipeOutputQuantity: '1',
    recipeTimeSeconds: '0',
};

export const DEFAULT_SECTIONS = {
    basic: true,
    recipe: false,
    assets: true,
    advanced: false,
};
