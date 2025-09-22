import type { SupplyFormData } from "../../components/ui/supply/supplyForm";

export const suppliesDefaultValues: SupplyFormData = {
    supplies: [
        { ingredient: 'Harina', quantity: 55, unit: 'kg' },
        { ingredient: 'Azúcar', quantity: 1.5, unit: 'kg' },
        { ingredient: 'Sal', quantity: 950, unit: 'gr' },
        { ingredient: 'Mejorador', quantity: 500, unit: 'gr' },
        { ingredient: 'Levadura', quantity: 480, unit: 'gr' },
        { ingredient: 'Agua', quantity: 30, unit: 'litros' },
        { ingredient: 'Harina Integral', quantity: 0, unit: 'kg' },
    ]
}