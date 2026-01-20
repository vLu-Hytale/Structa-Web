export interface WorkbenchData {
    [key: string]: {
        name: string;
        extra_fields?: {
            types?: string[];
            "max-tiers"?: number;
        };
    };
}

export interface WorkbenchSelection {
    benchId: string;
    benchName: string;
    type?: string;
    tier?: number;
}

export type DynamicFieldType = 'text' | 'number' | 'email' | 'dropdown';

export interface DynamicDropdownOption {
    value: string;
    label: string;
    fields?: DynamicField[];
}

export interface DynamicField {
    name: string;
    label: string;
    type: DynamicFieldType;
    placeholder?: string;
    required?: boolean;
    options?: Array<{ value: string; label: string }>;
}

export interface DynamicDropdownConfig {
    name: string;
    label: string;
    placeholder?: string;
    options: DynamicDropdownOption[];
}

export interface DynamicDropdownState {
    selectedOption: string;
    fieldValues: Record<string, string>;
}
