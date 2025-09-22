import { Box, Card, Field, Flex, For, Input, NativeSelect, NumberInput, Textarea } from '@chakra-ui/react';
import { forwardRef, useImperativeHandle } from 'react';
import { useForm } from 'react-hook-form';

export interface ControlFormData {
  weighingCount: number;
  weighingWeight: {
    weight: number;
    unit: string;
  };
  startHour?: string;
  endHour?: string;
  operatorsCount: number;
  observations?: string;
}

export interface ControlFormRef {
  getFormValues: () => ControlFormData;
  submitForm: () => Promise<ControlFormData>;
}

export interface ControlFormProps {
  defaultValues?: Partial<ControlFormData>;
  onValuesChange?: (values: Partial<ControlFormData>) => void;
}

export const ControlForm = forwardRef<ControlFormRef, ControlFormProps>(
  ({ defaultValues }, ref) => {
    const { register, getValues, handleSubmit } = useForm<ControlFormData>({
      defaultValues,
      mode: 'onChange',
    });

    useImperativeHandle(ref, () => ({
      getFormValues: (): ControlFormData => getValues(),
      submitForm: async (): Promise<ControlFormData> => {
        return new Promise((resolve, reject) => {
          handleSubmit(
            (data) => resolve(data),
            (errors) => reject(errors),
          )();
        });
      },
    }));
    return (
      <Box>
        <Card.Root w="100%" boxShadow="md">
          <Card.Header m={0} p={3} fontWeight={'bold'}>
            Control
          </Card.Header>
          <Card.Body pt={0}>
            <Flex
              fontSize="md"
              gap={{ md: 6, base: 3 }}
              wrap={'wrap'}
              justify={{
                sm: 'flex-start',
                base: 'center',
                md: 'flex-start',
              }}
            >
              <Flex gap={2} direction={'row'} w={{ base: '100%', sm: 'auto' }}>
                <Field.Root>
                  <Field.Label>Hora Inicio</Field.Label>
                  <Input type="time" min={0} 
                  {...register('startHour', { valueAsNumber: false })}
                  />
                </Field.Root>
              </Flex>
              <Flex gap={2} direction={'row'} w={{ base: '100%', sm: 'auto' }}>
                <Field.Root>
                  <Field.Label>Hora Fin</Field.Label>
                  <Input type="time" min={0} 
                  {...register('endHour', { valueAsNumber: false })}
                  />
                </Field.Root>
              </Flex>
              <Flex gap={2} direction={'row'} w={{ base: '100%', sm: 'auto' }}>
                <Field.Root>
                  <Field.Label>Cant. Operarios</Field.Label>
                  <NumberInput.Root min={0} w={'100%'}>
                    <NumberInput.Control />
                    <NumberInput.Input {...register('operatorsCount', { valueAsNumber: true })} />
                  </NumberInput.Root>
                </Field.Root>
              </Flex>
              <Flex gap={2} direction={'row'} w={{ base: '100%', sm: 'auto' }}>
                <Field.Root>
                  <Field.Label>Cant. Pesadas</Field.Label>
                  <NumberInput.Root min={0} w={'100%'}>
                    <NumberInput.Control />
                    <NumberInput.Input {...register('weighingCount', { valueAsNumber: true })}/>
                  </NumberInput.Root>
                </Field.Root>
              </Flex>
              <Flex gap={2} direction={'row'}>
                <Field.Root>
                  <Field.Label>Peso por Pesadas</Field.Label>
                  <Flex direction={'row'} gap={2}>
                    <NumberInput.Root min={0}>
                      <NumberInput.Control />
                      <NumberInput.Input {...register('weighingWeight.weight', { valueAsNumber: true })}/>
                    </NumberInput.Root>
                    <Field.Root maxW={'5rem'}>
                      <NativeSelect.Root>
                        <NativeSelect.Field {...register('weighingWeight.unit', { valueAsNumber: false })}>
                          <For each={['kg', 'gr']}>
                            {(item) => (
                              <option key={item} value={item}>
                                {item}
                              </option>
                            )}
                          </For>
                        </NativeSelect.Field>
                        <NativeSelect.Indicator />
                      </NativeSelect.Root>
                    </Field.Root>
                  </Flex>
                </Field.Root>
              </Flex>
              <Flex flex={1}>
                <Field.Root alignSelf={'center'}>
                  <Field.Label>Observaciones</Field.Label>
                  <Textarea autoresize w={'100%'} placeholder="Comment..." {...register('observations', { valueAsNumber: false })}/>
                </Field.Root>
              </Flex>
            </Flex>
          </Card.Body>
        </Card.Root>
      </Box>
    );
  },
);
