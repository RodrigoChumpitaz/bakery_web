import {
  Button,
  CloseButton,
  DataList,
  Dialog,
  Flex,
  Portal,
  Separator,
  Textarea,
  VStack,
} from '@chakra-ui/react';
import type { CalculateResultProps } from '../../types';
import { ToggleTip } from './toogletip';
import { LuInfo } from 'react-icons/lu';

export const Modal = (props: CalculateResultProps) => {
  return (
    <VStack alignItems="start">
      <Dialog.Root closeOnInteractOutside={false}>
        <Dialog.Trigger asChild>
          <Button variant="outline">Ver Resultados</Button>
        </Dialog.Trigger>
        <Portal>
          <Dialog.Backdrop />
          <Dialog.Positioner p={4}>
            <Dialog.Content>
              <Dialog.Header>
                <Dialog.Title>Resultado</Dialog.Title>
              </Dialog.Header>
              <Dialog.Body pb="8">
                <DataList.Root orientation="horizontal">
                  <DataList.Item>
                    <Flex align={'center'} w={'100%'}>
                      <DataList.ItemLabel minW={'max-content'}>Peso por Unidad</DataList.ItemLabel>
                      <Separator flex={'100%'} mx={2} size={'md'} />
                      <DataList.ItemValue minW={'max-content'}>{`${
                        props.breadWeightKgPerUnit * 1000
                      }gr`}</DataList.ItemValue>
                    </Flex>
                  </DataList.Item>
                  <DataList.Item>
                    <Flex align={'center'} w={'100%'}>
                      <DataList.ItemLabel minW={'max-content'}>
                        Cantidad de panes{' '}
                        <ToggleTip content="El total de panes estimado se ha calculado del total producido reduciendo el 1% por desperdicio.">
                          <Button size="xs" variant="ghost">
                            <LuInfo />
                          </Button>
                        </ToggleTip>
                      </DataList.ItemLabel>
                      <Separator flex={'100%'} mx={2} size={'md'} />
                      <DataList.ItemValue minW={'max-content'}>
                        {props.totalBreadsPerWeighing}
                      </DataList.ItemValue>
                    </Flex>
                  </DataList.Item>
                  <DataList.Item>
                    <Flex align={'center'} w={'100%'}>
                      <DataList.ItemLabel minW={'max-content'}>
                        Ganancia x menor{' '}
                        <ToggleTip content="La ganancia estimada al por menor se ha calculado suponiendo que el 100% del total de panes se venderá al por menor.">
                          <Button size="xs" variant="ghost">
                            <LuInfo />
                          </Button>
                        </ToggleTip>
                      </DataList.ItemLabel>
                      <Separator flex={'100%'} mx={2} size={'md'} />
                      <DataList.ItemValue
                        minW={'max-content'}
                      >{`S/${Number(props.gainRetailPerTotalBreads.toFixed(2))}`}</DataList.ItemValue>
                    </Flex>
                  </DataList.Item>
                  <DataList.Item>
                    <Flex align={'center'} w={'100%'}>
                      <DataList.ItemLabel minW={'max-content'}>
                        Ganancia x mayor{' '}
                        <ToggleTip content="La ganancia estimada al por mayor se ha calculado suponiendo que el 50% del total de panes se venderá al por mayor, y el otro 50% al por menor.">
                          <Button size="xs" variant="ghost">
                            <LuInfo />
                          </Button>
                        </ToggleTip>
                      </DataList.ItemLabel>
                      <Separator flex={'100%'} mx={2} size={'md'} />
                      <DataList.ItemValue
                        minW={'max-content'}
                      >{`S/${Number(props.gainWholesalePerTotalBreads.toFixed(2))}`}</DataList.ItemValue>
                    </Flex>
                  </DataList.Item>
                  <DataList.Item>
                    <Flex align={'center'} w={'100%'}>
                      <DataList.ItemLabel minW={'max-content'}>Total de masa</DataList.ItemLabel>
                      <Separator flex={'100%'} mx={2} size={'md'} />
                      <DataList.ItemValue
                        minW={'max-content'}
                      >{`${Number(props.totalDough.toFixed(2))} kg`}</DataList.ItemValue>
                    </Flex>
                  </DataList.Item>
                  <DataList.Item>
                    <Flex align={'center'} w={'100%'}>
                      <DataList.ItemLabel minW={'max-content'}>Cantidad total de pesadas</DataList.ItemLabel>
                      <Separator flex={'100%'} mx={2} size={'md'} />
                      <DataList.ItemValue minW={'max-content'}>{Number(props.totalWeighingsCount.toFixed(2))}</DataList.ItemValue>
                    </Flex>
                  </DataList.Item>
                  <DataList.Item>
                    <Flex align={'center'} w={'100%'}>
                      <DataList.ItemLabel minW={'max-content'}>Panes por kg de harina</DataList.ItemLabel>
                      <Separator flex={'100%'} mx={2} size={'md'} />
                      <DataList.ItemValue minW={'max-content'}>{props.breadsPerKgWeighing}</DataList.ItemValue>
                    </Flex>
                  </DataList.Item>
                </DataList.Root>
                <Textarea placeholder="Agrega un comentario..." mt="8" />
              </Dialog.Body>
              <Dialog.Footer>
                <Button>Guardar</Button>
                <Dialog.ActionTrigger asChild>
                  <Button variant="outline">Cancel</Button>
                </Dialog.ActionTrigger>
              </Dialog.Footer>
              <Dialog.CloseTrigger asChild>
                <CloseButton size="sm" />
              </Dialog.CloseTrigger>
            </Dialog.Content>
          </Dialog.Positioner>
        </Portal>
      </Dialog.Root>
    </VStack>
  );
};
