export interface CalculateResultProps {
  breadWeightKgPerUnit: number; // Peso del pan en kg por unidad
  totalDough: number; // Masa total en kg
  totalWeighingsCount: number; // Cantidad total de pesadas
  totalBreadsPerWeighing: number; // Cantidad total de panes por pesada
  breadsPerKgWeighing: number; // Cantidad de panes por kg de harina
  gainRetailPerTotalBreads: number; // Ganancia total por venta al menor
  gainWholesalePerTotalBreads: number; // Ganancia total por venta al mayor (considerando que la mitad del total es al mayor)
}