import React from 'react';
import type { WorkbenchData, WorkbenchSelection, DynamicDropdownConfig, DynamicDropdownState } from './types';
import DynamicDropdown from './DynamicDropdown';

type WorkbenchDropdownProps = {
    workbenchData: WorkbenchData;
    value: WorkbenchSelection | null;
    onChange: (selection: WorkbenchSelection | null) => void;
};

const toDynamicConfig = (workbenchData: WorkbenchData): DynamicDropdownConfig => {
    const options = Object.entries(workbenchData)
        .sort(([, a], [, b]) => a.name.localeCompare(b.name))
        .map(([id, bench]) => {
        const fields: NonNullable<DynamicDropdownConfig['options'][number]['fields']> = [];

        if (bench.extra_fields?.types && bench.extra_fields.types.length > 0) {
            fields.push({
                name: 'type',
                label: 'Type',
                type: 'dropdown',
                placeholder: 'Select a type...',
                options: bench.extra_fields.types.sort().map(t => ({ value: t, label: t })),
            });
        }

        if (typeof bench.extra_fields?.['max-tiers'] === 'number') {
            const max = bench.extra_fields['max-tiers'];
            const tierOptions = Array.from({ length: max }, (_, i) => ({ value: String(i + 1), label: `Tier ${i + 1}` }));
            fields.push({
                name: 'tier',
                label: 'Tier',
                type: 'dropdown',
                placeholder: 'Select a tier...',
                options: tierOptions,
            });
        }

        return {
            value: id,
            label: bench.name,
            fields,
        };
    });

    return {
        name: 'workbench',
        label: 'Workbench',
        placeholder: 'Select a workbench...',
        options,
    };
};

const WorkbenchDropdown: React.FC<WorkbenchDropdownProps> = ({ workbenchData, value, onChange }) => {
    const config = toDynamicConfig(workbenchData);

    const dynamicState: DynamicDropdownState = {
        selectedOption: value?.benchId || '',
        fieldValues: {
            ...(value?.type ? { type: value.type } : {}),
            ...(value?.tier ? { tier: String(value.tier) } : {}),
        },
    };

    const handleDynamicChange = (state: DynamicDropdownState) => {
        if (!state.selectedOption) {
            onChange(null);
            return;
        }

        const benchId = state.selectedOption;
        const benchName = workbenchData[benchId]?.name || '';
        const type = state.fieldValues['type'] || undefined;
        const tier = state.fieldValues['tier'] ? parseInt(state.fieldValues['tier'], 10) : undefined;

        onChange({ benchId, benchName, type, tier });
    };

    return (
        <DynamicDropdown config={config} value={dynamicState} onChange={handleDynamicChange} />
    );
};

export default WorkbenchDropdown;
