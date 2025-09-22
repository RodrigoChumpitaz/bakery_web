import { forwardRef, useImperativeHandle } from 'react';
import { Toaster } from '../toaster';
import { Box, Field, Flex, For, NativeSelect, NumberInput } from '@chakra-ui/react';
import { useForm } from 'react-hook-form';

export interface ISupplyData {
  id?: string;
  ingredient: string;
  quantity: number;
  unit: string;
}

export interface SupplyFormData {
  supplies: ISupplyData[];
}

export interface SupplyFormRef {
  getFormValues: () => SupplyFormData;
  submitForm: () => Promise<SupplyFormData>;
  isValid: () => boolean;
  reset: () => void;
}

export interface SupplyFormProps {
  defaultValues?: Partial<SupplyFormData>;
  onValuesChange?: (values: Partial<SupplyFormData>) => void;
}

export const SupplyForm = forwardRef<SupplyFormRef, SupplyFormProps>(({ defaultValues }, ref) => {
  const {
    register,
    getValues,
    handleSubmit,
    formState: { isValid },
    reset,
  } = useForm<SupplyFormData>({ defaultValues: defaultValues as SupplyFormData, mode: 'onChange' });

  useImperativeHandle(ref, () => ({
    getFormValues: (): SupplyFormData => getValues(),
    isValid: (): boolean => isValid,
    reset: (): void => reset(),
    submitForm: async (): Promise<SupplyFormData> => {
      return new Promise((resolve, reject) => {
        handleSubmit(
          (data: SupplyFormData) => resolve(data),
          (errors) => reject(errors),
        )();
      });
    },
  }));

  return (
    <Box>
      <Toaster />
      <Flex
        fontSize="md"
        gap={{ md: 6, base: 3 }}
        wrap={'wrap'}
        justify={{ sm: 'center', base: 'center', md: 'flex-start' }}
      >
        <Flex gap={2} direction={'row'}>
          <Field.Root justifyContent={'space-between'} required>
            <Field.Label
              {...register('supplies.0.ingredient', {
                valueAsNumber: false,
                value: 'Harina',
                required: true,
              })}
            >
              Harina <Field.RequiredIndicator />
            </Field.Label>
            <NumberInput.Root min={0}>
              <NumberInput.Control />
              <NumberInput.Input
                {...register('supplies.0.quantity', {
                  valueAsNumber: true,
                  required: { message: 'Cantidad requerida', value: true },
                })}
              />
            </NumberInput.Root>
          </Field.Root>
          <Field.Root
            /* alignSelf={closable ? 'auto': 'end'} */
            alignSelf={'end'}
            justifyContent={'space-between'}
            alignItems={'end'}
            maxW={'5rem'}
          >
            <NativeSelect.Root>
              <NativeSelect.Field {...register('supplies.0.unit', { valueAsNumber: false })}>
                <For each={['kg', 'gr', 'lb', 'sacos']}>
                  {(unit) => <option key={unit}>{unit}</option>}
                </For>
              </NativeSelect.Field>
              <NativeSelect.Indicator />
            </NativeSelect.Root>
          </Field.Root>
          {/* { errors.supplies && errors.supplies[0]?.quantity && <Box>{errors.supplies[0].quantity.message}</Box> } */}
        </Flex>
        <Flex gap={2} direction={'row'}>
          <Field.Root justifyContent={'space-between'} required>
            <Field.Label
              {...register('supplies.1.ingredient', { valueAsNumber: false, value: 'Azúcar' })}
            >
              Azúcar <Field.RequiredIndicator />
            </Field.Label>
            <NumberInput.Root min={0}>
              <NumberInput.Control />
              <NumberInput.Input
                {...register('supplies.1.quantity', { valueAsNumber: true, required: true })}
              />
            </NumberInput.Root>
          </Field.Root>
          <Field.Root
            /* alignSelf={closable ? 'auto': 'end'} */
            alignSelf={'end'}
            justifyContent={'space-between'}
            alignItems={'end'}
            maxW={'5rem'}
          >
            <NativeSelect.Root>
              <NativeSelect.Field {...register('supplies.1.unit', { valueAsNumber: false })}>
                <For each={['kg', 'gr', 'lb', 'sacos']}>
                  {(unit) => <option key={unit}>{unit}</option>}
                </For>
              </NativeSelect.Field>
              <NativeSelect.Indicator />
            </NativeSelect.Root>
          </Field.Root>
        </Flex>
        <Flex gap={2} direction={'row'}>
          <Field.Root justifyContent={'space-between'} required>
            <Field.Label
              {...register('supplies.2.ingredient', { valueAsNumber: false, value: 'Sal' })}
            >
              Sal <Field.RequiredIndicator />
            </Field.Label>
            <NumberInput.Root min={0}>
              <NumberInput.Control />
              <NumberInput.Input
                {...register('supplies.2.quantity', { valueAsNumber: true, required: true })}
              />
            </NumberInput.Root>
          </Field.Root>
          <Field.Root
            /* alignSelf={closable ? 'auto': 'end'} */
            alignSelf={'end'}
            justifyContent={'space-between'}
            alignItems={'end'}
            maxW={'5rem'}
          >
            <NativeSelect.Root>
              <NativeSelect.Field {...register('supplies.2.unit', { valueAsNumber: false })}>
                <For each={['gr', 'kg']}>{(unit) => <option key={unit}>{unit}</option>}</For>
              </NativeSelect.Field>
              <NativeSelect.Indicator />
            </NativeSelect.Root>
          </Field.Root>
        </Flex>
        <Flex gap={2} direction={'row'}>
          <Field.Root justifyContent={'space-between'} required>
            <Field.Label
              {...register('supplies.3.ingredient', { valueAsNumber: false, value: 'Mejorador' })}
            >
              Mejorador <Field.RequiredIndicator />
            </Field.Label>
            <NumberInput.Root min={0}>
              <NumberInput.Control />
              <NumberInput.Input
                {...register('supplies.3.quantity', { valueAsNumber: true, required: true })}
              />
            </NumberInput.Root>
          </Field.Root>
          <Field.Root
            /* alignSelf={closable ? 'auto': 'end'} */
            alignSelf={'end'}
            justifyContent={'space-between'}
            alignItems={'end'}
            maxW={'5rem'}
          >
            <NativeSelect.Root>
              <NativeSelect.Field {...register('supplies.3.unit', { valueAsNumber: false })}>
                <For each={['gr', 'kg']}>{(unit) => <option key={unit}>{unit}</option>}</For>
              </NativeSelect.Field>
              <NativeSelect.Indicator />
            </NativeSelect.Root>
          </Field.Root>
        </Flex>
        <Flex gap={2} direction={'row'}>
          <Field.Root justifyContent={'space-between'} required>
            <Field.Label
              {...register('supplies.4.ingredient', { valueAsNumber: false, value: 'Levadura' })}
            >
              Levadura <Field.RequiredIndicator />
            </Field.Label>
            <NumberInput.Root min={0}>
              <NumberInput.Control />
              <NumberInput.Input
                {...register('supplies.4.quantity', { valueAsNumber: true, required: true })}
              />
            </NumberInput.Root>
          </Field.Root>
          <Field.Root
            /* alignSelf={closable ? 'auto': 'end'} */
            alignSelf={'end'}
            justifyContent={'space-between'}
            alignItems={'end'}
            maxW={'5rem'}
          >
            <NativeSelect.Root>
              <NativeSelect.Field {...register('supplies.4.unit', { valueAsNumber: false })}>
                <For each={['gr', 'kg']}>{(unit) => <option key={unit}>{unit}</option>}</For>
              </NativeSelect.Field>
              <NativeSelect.Indicator />
            </NativeSelect.Root>
          </Field.Root>
        </Flex>
        <Flex gap={2} direction={'row'}>
          <Field.Root justifyContent={'space-between'} required>
            <Field.Label
              {...register('supplies.5.ingredient', { valueAsNumber: false, value: 'Agua' })}
            >
              Agua <Field.RequiredIndicator />
            </Field.Label>
            <NumberInput.Root min={0}>
              <NumberInput.Control />
              <NumberInput.Input
                {...register('supplies.5.quantity', { valueAsNumber: true, required: true })}
              />
            </NumberInput.Root>
          </Field.Root>
          <Field.Root
            /* alignSelf={closable ? 'auto': 'end'} */
            alignSelf={'end'}
            justifyContent={'space-between'}
            alignItems={'end'}
            maxW={'5rem'}
          >
            <NativeSelect.Root>
              <NativeSelect.Field {...register('supplies.5.unit', { valueAsNumber: false })}>
                <For each={['litros']}>{(unit) => <option key={unit}>{unit}</option>}</For>
              </NativeSelect.Field>
              <NativeSelect.Indicator />
            </NativeSelect.Root>
          </Field.Root>
        </Flex>
        <Flex gap={2} direction={'row'}>
          <Field.Root justifyContent={'space-between'}>
            <Field.Label
              {...register('supplies.6.ingredient', {
                valueAsNumber: false,
                value: 'Harina Integral',
              })}
            >
              Harina Integral
            </Field.Label>
            <NumberInput.Root min={0}>
              <NumberInput.Control />
              <NumberInput.Input
                {...register('supplies.6.quantity', { valueAsNumber: true })}
              />
            </NumberInput.Root>
          </Field.Root>
          <Field.Root
            /* alignSelf={closable ? 'auto': 'end'} */
            alignSelf={'end'}
            justifyContent={'space-between'}
            alignItems={'end'}
            maxW={'5rem'}
          >
            <NativeSelect.Root>
              <NativeSelect.Field {...register('supplies.6.unit', { valueAsNumber: false })}>
                <For each={['gr', 'kg']}>{(unit) => <option key={unit}>{unit}</option>}</For>
              </NativeSelect.Field>
              <NativeSelect.Indicator />
            </NativeSelect.Root>
          </Field.Root>
        </Flex>
        {/* -------------------------------------------------------- */}
        {/* <Flex alignItems="end" flex={1} justifyContent={'center'} gap={2}>
          <Button
            type="button"
            w={{ md: 'unset', base: '100%' }}
            bg="#945B35"
            color="#ffff"
            // onClick={(e) => handleAddSupply(e)}
          >
            Agregar Insumo
          </Button>
        </Flex> */}
      </Flex>
    </Box>
  );
});
