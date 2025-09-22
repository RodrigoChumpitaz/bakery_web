import {
  Box,
  Field,
  Flex,
  For,
  NativeSelect,
  NumberInput,
} from '@chakra-ui/react';

export const SupplyFormV2 = () => {
  return (
    <Box as="form">
      <Flex
        fontSize="md"
        gap={{ md: 6, base: 3 }}
        wrap={'wrap'}
        justify={{ sm: 'center', base: 'center', md: 'flex-start' }}
      >
        <Flex gap={2} direction={'row'}>
          <Field.Root justifyContent={'space-between'}>
            <Field.Label>Azúcar</Field.Label>
            <NumberInput.Root min={0}>
              <NumberInput.Control />
              <NumberInput.Input />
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
              <NativeSelect.Field>
                <For each={['kg', 'gr', 'lb', 'sacks']}>
                  {(unit) => (
                    <option key={unit} value={unit}>
                      {unit}
                    </option>
                  )}
                </For>
              </NativeSelect.Field>
              <NativeSelect.Indicator />
            </NativeSelect.Root>
          </Field.Root>
        </Flex>
        <Flex gap={2} direction={'row'}>
          <Field.Root justifyContent={'space-between'}>
            <Field.Label>Harina Preferida</Field.Label>
            <NumberInput.Root min={0}>
              <NumberInput.Control />
              <NumberInput.Input />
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
              <NativeSelect.Field>
                <For each={['kg', 'gr', 'lb', 'sacks']}>
                  {(unit) => (
                    <option key={unit} value={unit}>
                      {unit}
                    </option>
                  )}
                </For>
              </NativeSelect.Field>
              <NativeSelect.Indicator />
            </NativeSelect.Root>
          </Field.Root>
        </Flex>
        <Flex gap={2} direction={'row'}>
          <Field.Root justifyContent={'space-between'}>
            <Field.Label>Levadura</Field.Label>
            <NumberInput.Root min={0}>
              <NumberInput.Control />
              <NumberInput.Input />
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
              <NativeSelect.Field>
                <For each={['kg', 'gr', 'lb', 'sacks']}>
                  {(unit) => (
                    <option key={unit} value={unit}>
                      {unit}
                    </option>
                  )}
                </For>
              </NativeSelect.Field>
              <NativeSelect.Indicator />
            </NativeSelect.Root>
          </Field.Root>
        </Flex>
        <Flex gap={2} direction={'row'}>
          <Field.Root justifyContent={'space-between'}>
            <Field.Label>Mejorador</Field.Label>
            <NumberInput.Root min={0}>
              <NumberInput.Control />
              <NumberInput.Input />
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
              <NativeSelect.Field>
                <For each={['kg', 'gr', 'lb', 'sacks']}>
                  {(unit) => (
                    <option key={unit} value={unit}>
                      {unit}
                    </option>
                  )}
                </For>
              </NativeSelect.Field>
              <NativeSelect.Indicator />
            </NativeSelect.Root>
          </Field.Root>
        </Flex>
        <Flex gap={2} direction={'row'}>
          <Field.Root justifyContent={'space-between'}>
            <Field.Label>Sal</Field.Label>
            <NumberInput.Root min={0}>
              <NumberInput.Control />
              <NumberInput.Input />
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
              <NativeSelect.Field>
                <For each={['kg', 'gr', 'lb', 'sacks']}>
                  {(unit) => (
                    <option key={unit} value={unit}>
                      {unit}
                    </option>
                  )}
                </For>
              </NativeSelect.Field>
              <NativeSelect.Indicator />
            </NativeSelect.Root>
          </Field.Root>
        </Flex>
      </Flex>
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
    </Box>
  );
};
