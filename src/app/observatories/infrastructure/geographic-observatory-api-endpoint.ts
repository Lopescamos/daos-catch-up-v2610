import { BaseApiEndpoint } from '../../shared/infrastructure/base-api-endpoint';
import { GeographicObservatory } from '../domain/model/geographic-observatory.entity';
import { GeographicObservatoryResponse, GeographicObservatoryResource } from './geographic-observatory-response';
import { GeographicObservatoryAssembler } from './geographic-observatory-assembler';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

export class GeographicObservatoryApiEndpoint extends BaseApiEndpoint<
  GeographicObservatory,
  GeographicObservatoryResource,
  GeographicObservatoryResponse,
  GeographicObservatoryAssembler
> {
  constructor(http: HttpClient) {
    super(
      http,
      `${environment.observatoryPlatformApiBaseUrl}${environment.geographicObservatoryEndpointPath}`,
      new GeographicObservatoryAssembler(),
    );
  }
}
