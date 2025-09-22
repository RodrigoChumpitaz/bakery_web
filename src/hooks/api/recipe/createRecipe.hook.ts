import { useMutation } from "@tanstack/react-query";
import type { CreateRecipePayload } from "../../../maps";
import { api } from "../../../services/main";
import type { BaseResponse, GetSuppliesResponseOne } from "../../../types";

type Response = BaseResponse<GetSuppliesResponseOne & {
    breadWeightKgPerUnit: number;
    totalDough: number;
    totalWeighingsCount: number;
    totalBreadsPerWeighing: number;
    breadsPerKgWeighing: number;
    gainRetailPerTotalBreads: number;
    gainWholesalePerTotalBreads: number;
}>;
const createRecipe = async (pyaload: CreateRecipePayload) => {
    const { data} = await api.post<Response>("/recipes", pyaload);
    return data;
}

export const useCreateRecipe = () => {
    return useMutation({
        mutationFn: createRecipe,
    })
}