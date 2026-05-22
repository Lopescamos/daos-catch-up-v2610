import { BaseApiEndpoint } from '../../shared/infrastructure/base-api-endpoint';
import { CountryItem } from '../domain/model/country-item.entity';
import { CountryItemResponse, CountryItemResource } from './country-item-response';
import { CountryItemAssembler } from './country-item-assembler';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

export class CountryItemApiEndpoint extends BaseApiEndpoint<
  CountryItem,
  CountryItemResource,
  CountryItemResponse,
  CountryItemAssembler
> {
  constructor(http: HttpClient) {
    super(
      http,
      `${environment.observatoryPlatformApiBaseUrl}${environment.countryItemsEndpointPath}`,
      new CountryItemAssembler(),
    );
  }
}
