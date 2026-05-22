import { BaseResource, BaseResponse } from '../../shared/infrastructure/base-response';

export interface CountryItemResponse extends BaseResponse {
  categories: CountryItemResource[];
}

export interface CountryItemResource extends BaseResource {
  id: number;
  observatoryId: number;
  regionCode: string;
  countryName: string;
  officialName: string;
  flagUrl: string;
  area: number;
  population: number;
  startOfWeek: string;
  registeredAt: Date;
}
