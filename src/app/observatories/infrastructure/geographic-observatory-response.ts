import { BaseResource, BaseResponse } from '../../shared/infrastructure/base-response';

export interface GeographicObservatoryResponse extends BaseResponse {
  categories: GeographicObservatoryResource[];
}

export interface GeographicObservatoryResource extends BaseResource {
  id: number;
  name: string;
  regionCode: string;
}
