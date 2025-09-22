export interface BaseResponse<Result> {
    success: boolean;
    result:  Result;
}

export interface GetSuppliesResponse {
    data:         GetSuppliesResponseOne[];
    page:         number;
    limit:        number;
    totalPages:   number;
    totalRecords: number;
}

export interface GetSuppliesResponseOne {
    id:             string;
    name:           string;
    category:       string;
    purchasePrice:  number;
    currentStock:   number;
    minStock:       number;
    provider:       string;
    unit:           string;
    availableUnits: string[];
    priority:       string;
    createdAt:      Date;
    updatedAt:      Date;
}
