import { Box, Card, Combobox, Flex, Portal, useFilter, useListCollection } from '@chakra-ui/react';
import { forwardRef, useImperativeHandle } from 'react';
import { useForm } from 'react-hook-form';

const bakeryItems = [
  {
    label: 'Francés',
    value: 'Francés',
  },
  {
    label: 'Leña',
    value: 'Leña',
  },
  {
    label: 'Manteca e Integral',
    value: 'Manteca e Integral',
  },
  {
    label: 'Ciabatta',
    value: 'Ciabatta',
  },
  {
    label: 'Caracol',
    value: 'Caracol',
  },
];

const productionStages = [
  {
    label: 'Única',
    value: '',
  },
  {
    label: '1° Tanda',
    value: '1° Tanda',
  },
  {
    label: '2° Tanda',
    value: '2° Tanda',
  },
  {
    label: '3° Tanda',
    value: '3° Tanda',
  },
  {
    label: '4° Tanda',
    value: '4° Tanda',
  },
];

export interface RecipeHeaderFormData {
  name: string;
  targetProduct: string;
  productionStage: string;
}

export interface RecipeHeaderFormRef {
  getFormValues: () => RecipeHeaderFormData;
  submitForm: () => Promise<RecipeHeaderFormData>;
  // isValid: ()
}

export interface RecipeHeaderProps {
  defaultValues?: RecipeHeaderFormData;
  onValuesChange?: (values: Partial<RecipeHeaderFormData>) => void;
}

export const RecipeHeaderForm = forwardRef<RecipeHeaderFormRef, RecipeHeaderProps>(
  ({ defaultValues }, ref) => {
    const { contains } = useFilter({ sensitivity: 'base' });
    const { collection, filter } = useListCollection({
      initialItems: bakeryItems,
      filter: contains,
    });
    const { collection: stageCollection, filter: stageFilter } = useListCollection({
      initialItems: productionStages,
      filter: contains,
    });
    const { register, handleSubmit, getValues } = useForm<RecipeHeaderFormData>({ defaultValues, mode: 'onChange' });

    useImperativeHandle(ref, () => ({
        getFormValues: (): RecipeHeaderFormData => getValues(),
        submitForm: async (): Promise<RecipeHeaderFormData> => {
          return new Promise((resolve, reject) => {
            handleSubmit(
                (data) => resolve(data),
                (errors) => reject(errors)
            )()
          })
        }
    }))

    return (
      <Box>
        <Flex direction="row" gap="2" wrap="wrap" align="center" justify="center" mb={8}>
          <Card.Title fontSize="4xl" fontWeight="bold" textAlign="center"
          { ...register('name', { value: 'Receta' }) }
          >
            Receta
          </Card.Title>
          <Flex
            direction="row"
            wrap="wrap"
            align="center"
            justify="center"
            gap={{ base: 2, md: 1 }}
            mt={{ base: 1, md: 1 }}
          >
            <Combobox.Root
              collection={collection}
              onInputValueChange={(e) => filter(e.inputValue)}
              width="auto"
              { ...register('targetProduct', { valueAsNumber: false }) }
            >
              <Combobox.Control>
                <Combobox.Input placeholder="Tipo de Pan" width="auto" minW="120px" />
                <Combobox.IndicatorGroup>
                  <Combobox.ClearTrigger />
                  <Combobox.Trigger />
                </Combobox.IndicatorGroup>
              </Combobox.Control>
              <Portal>
                <Combobox.Positioner>
                  <Combobox.Content>
                    <Combobox.Empty>No items found</Combobox.Empty>
                    {collection.items.map((item) => (
                      <Combobox.Item item={item} key={item.label}>
                        {item.label}
                        <Combobox.ItemIndicator />
                      </Combobox.Item>
                    ))}
                  </Combobox.Content>
                </Combobox.Positioner>
              </Portal>
            </Combobox.Root>
            <Combobox.Root
              collection={stageCollection}
              onInputValueChange={(e) => stageFilter(e.inputValue)}
              width="auto"
              { ...register('productionStage', { valueAsNumber: false }) }
            >
              <Combobox.Control>
                <Combobox.Input placeholder="Tanda" width="auto" minW="120px" />
                <Combobox.IndicatorGroup>
                  <Combobox.ClearTrigger />
                  <Combobox.Trigger />
                </Combobox.IndicatorGroup>
              </Combobox.Control>
              <Portal>
                <Combobox.Positioner>
                  <Combobox.Content>
                    <Combobox.Empty>No items found</Combobox.Empty>
                    {stageCollection.items.map((item) => (
                      <Combobox.Item item={item} key={item.label}>
                        {item.label}
                        <Combobox.ItemIndicator />
                      </Combobox.Item>
                    ))}
                  </Combobox.Content>
                </Combobox.Positioner>
              </Portal>
            </Combobox.Root>
          </Flex>
        </Flex>
      </Box>
    );
  },
);
