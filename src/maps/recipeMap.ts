import type { ControlFormData } from "../components/ui/control/controlForm";
import type { RecipeHeaderFormData } from "../components/ui/header/recipeHeaderForm";
import type { SupplyFormData } from "../components/ui/supply/supplyForm";

interface RecipeMapToService {
    headerData: RecipeHeaderFormData,
    suppliesData: SupplyFormData,
    controlData: ControlFormData,
}

export interface CreateRecipePayload {
    name: string;
    targetProduct: string;
    productionStage: string;
    supplies: Array<{
        id?: string;
        ingredient: string;
        quantity: number;
        unit: string;
    }>;
    weighingCount: number;
    weighingWeight: {
        weight: number | string;
        unit: string;
    };
    startHour?: string;
    endHour?: string;
    operatorsCount: number;
    observations?: string;
}

class RecipeMaps {
    static toService({ controlData, headerData, suppliesData }: RecipeMapToService): CreateRecipePayload {
        return {
            name: headerData.name,
            targetProduct: headerData.targetProduct,
            productionStage: headerData.productionStage,
            supplies: suppliesData.supplies,
            weighingCount: controlData.weighingCount,
            weighingWeight: {
                unit: controlData.weighingWeight.unit,
                weight: Number(controlData.weighingWeight.weight) || 0,
            },
            startHour: controlData.startHour,
            endHour: controlData.endHour,
            operatorsCount: controlData.operatorsCount,
            observations: controlData.observations,
        }
    }
}

export const recipeMap = RecipeMaps;