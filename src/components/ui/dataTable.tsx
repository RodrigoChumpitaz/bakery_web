import { Button, Table } from '@chakra-ui/react';
import type { CalculateResultProps } from '../../types';
import { ToggleTip } from './toogletip';
import { LuInfo } from 'react-icons/lu';

export const GainResultTable = ({
  totalBreadsPerWeighing,
  gainRetailPerTotalBreads,
  gainWholesalePerTotalBreads,
  breadWeightKgPerUnit,
  totalDough,
  totalWeighingsCount,
  breadsPerKgWeighing,
}: CalculateResultProps) => {
  return (
    <>
      <Table.Root borderSpacing={1} borderCollapse="separate" variant={'outline'}>
        <Table.Header>
          <Table.Row>
            <Table.ColumnHeader textAlign={'center'}>Peso por unidad</Table.ColumnHeader>
            <Table.ColumnHeader textAlign={'center'}>
              Cantidad Panes (estimado){' '}
              <ToggleTip content="El total de panes estimado se ha calculado del total producido reduciendo el 1% por desperdicio.">
                <Button size="xs" variant="ghost">
                  <LuInfo />
                </Button>
              </ToggleTip>
            </Table.ColumnHeader>
            <Table.ColumnHeader textAlign={'center'}>
              Ganancia estimada x menor{' '}
              <ToggleTip content="La ganancia estimada al por menor se ha calculado suponiendo que el 100% del total de panes se venderá al por menor.">
                <Button size="xs" variant="ghost">
                  <LuInfo />
                </Button>
              </ToggleTip>
            </Table.ColumnHeader>
            <Table.ColumnHeader textAlign={'center'}>
              Ganancia estimada x mayor{' '}
              <ToggleTip content="La ganancia estimada al por mayor se ha calculado suponiendo que el 50% del total de panes se venderá al por mayor, y el otro 50% al por menor.">
                <Button size="xs" variant="ghost">
                  <LuInfo />
                </Button>
              </ToggleTip>
            </Table.ColumnHeader>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          <Table.Row>
            <Table.Cell textAlign={'center'}>{`${breadWeightKgPerUnit * 1000} gr`}</Table.Cell>
            <Table.Cell textAlign={'center'}>{totalBreadsPerWeighing}</Table.Cell>
            <Table.Cell textAlign={'center'}>{`S/${Number(gainRetailPerTotalBreads.toFixed(2))}`}</Table.Cell>
            <Table.Cell textAlign={'center'}>{`S/${Number(gainWholesalePerTotalBreads.toFixed(2))}`}</Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table.Root>
      <Table.Root mt={4} borderSpacing={1} borderCollapse="separate" variant={'outline'}>
        <Table.Header>
          <Table.Row>
            <Table.ColumnHeader textAlign={'center'}>Total de Masa</Table.ColumnHeader>
            <Table.ColumnHeader textAlign={'center'}>Cantidad total de pesadas</Table.ColumnHeader>
            <Table.ColumnHeader textAlign={'center'}>Panes por kg de harina</Table.ColumnHeader>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          <Table.Row>
            <Table.Cell textAlign={'center'}>{`${Number(totalDough.toFixed(2))} kg`}</Table.Cell>
            <Table.Cell textAlign={'center'}>{Number(totalWeighingsCount.toFixed(2))}</Table.Cell>
            <Table.Cell textAlign={'center'}>{breadsPerKgWeighing}</Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table.Root>
    </>
  );
};
