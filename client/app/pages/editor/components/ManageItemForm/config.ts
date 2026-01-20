export type SectionKey = 'basic' | 'assets' | 'recipe' | 'advanced';

export interface SectionConfig {
    key: SectionKey;
    label: string;
}

export const SECTIONS: SectionConfig[] = [
    { key: 'basic', label: 'Basic Information' },
    { key: 'assets', label: 'Assets & Visuals' },
    { key: 'recipe', label: 'Recipe Settings' },
    { key: 'advanced', label: 'Advanced Settings' },
];

export const NAV_BUTTONS = SECTIONS;
