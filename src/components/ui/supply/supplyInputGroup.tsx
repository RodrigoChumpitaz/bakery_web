import {
  Field,
  Flex,
  For,
  IconButton,
  NativeSelect,
  NumberInput,
} from '@chakra-ui/react';
import React from 'react';
import { Controller } from 'react-hook-form';
import { GrClose } from 'react-icons/gr';
import type { GetSuppliesResponseOne } from '../../../types';

// interface Supply {
//   id: string;
//   name: string;
//   units: string[];
// }

// export interface ISupplyValue {
//   quantity: number;
//   unit: string;
// }

export interface FormData {
  [key: string]: any; // Cada key será el ID del insumo
}

export const SupplyInputGroup = React.memo(
  ({
    supply,
    control,
    closable,
    defaultValue = { quantity: 0, unit: supply.availableUnits[0] },
    getClosableGroup
  }: {
    supply: GetSuppliesResponseOne;
    control: any;
    closable?: boolean;
    getClosableGroup?: (id: string) => void;
    defaultValue?: any;
  }) => {
    return (
      <Flex gap={2} direction={'row'}>
        <Field.Root justifyContent={'space-between'}>
          <Field.Label>{supply.name}</Field.Label>
          <Controller
            name={`${supply.id}.quantity`}
            control={control}
            defaultValue={defaultValue.quantity}
            render={({ field }) => (
              <NumberInput.Root
                min={0}
                value={field.value?.toString() || '0'}
                onValueChange={(details) => {
                  field.onChange(details.valueAsNumber || 0);
                }}
              >
                <NumberInput.Control />
                <NumberInput.Input />
              </NumberInput.Root>
            )}
          />
        </Field.Root>

        <Field.Root alignSelf={closable ? 'auto': 'end'} justifyContent={"space-between"} alignItems={"end"} maxW={'5rem'}>
          {closable && (
            <IconButton
              aria-label="Remove supply"  
              rounded="sm"
              size={'xs'}
              colorPalette={"red"}
              onClick={getClosableGroup ? () => getClosableGroup(supply.id) : undefined}
            >
              <GrClose />
            </IconButton>
          )}
          <Controller
            name={`${supply.id}.unit`}
            control={control}
            defaultValue={defaultValue.unit}
            render={({ field }) => (
              <NativeSelect.Root>
                <NativeSelect.Field
                  value={field.value}
                  onChange={(e) => field.onChange(e.target.value)}
                >
                  <For each={supply.availableUnits}>
                    {(unit) => (
                      <option key={unit} value={unit}>
                        {unit}
                      </option>
                    )}
                  </For>
                </NativeSelect.Field>
                <NativeSelect.Indicator />
              </NativeSelect.Root>
            )}
          />
        </Field.Root>
      </Flex>
    );
  },
);
