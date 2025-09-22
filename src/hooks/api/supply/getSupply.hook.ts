import { useQuery } from "@tanstack/react-query";
import { api } from "../../../services/main"
import type { BaseResponse, GetSuppliesResponse } from "../../../types";

const getSupplies = async () => {
    const queryParams = {
        page: 1,
        limit: 25,
    }
    const { data } = await api.get<BaseResponse<GetSuppliesResponse>>("/supplies", { params: queryParams } );
    return data.result.data
}

export const useFetchSupplies = () => {
    return useQuery({
        queryKey: ['supplies'],
        queryFn: getSupplies,
        retry: 2,
        refetchOnWindowFocus: false,
    })
}