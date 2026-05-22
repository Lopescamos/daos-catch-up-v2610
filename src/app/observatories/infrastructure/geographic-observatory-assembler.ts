/**
 * @summary Assembler class responsible for transforming API resources
 * into domain entities and collections.
 *
 * @author Kevin Lopez
 */
import { BaseAssembler } from '../../shared/infrastructure/base-assembler';
import { GeographicObservatory } from '../domain/model/geographic-observatory.entity';
import { GeographicObservatoryResponse, GeographicObservatoryResource } from './geographic-observatory-response';

export class GeographicObservatoryAssembler implements BaseAssembler<
  GeographicObservatory,
  GeographicObservatoryResource,
  GeographicObservatoryResponse
> {
  toEntitiesFromResponse(response: GeographicObservatoryResponse): GeographicObservatory[] {
    return response.categories.map((resource) =>
      this.toEntityFromResource(resource as GeographicObservatoryResource),
    );
  }

  toEntityFromResource(resource: GeographicObservatoryResource): GeographicObservatory {
    return new GeographicObservatory({
      id: resource.id,
      name: resource.name,
      regionCode: resource.regionCode,
    });
  }

  toResourceFromEntity(entity: GeographicObservatory): GeographicObservatoryResource {
    return {
      id: entity.id,
      name: entity.name,
      regionCode: entity.regionCode,
    } as GeographicObservatoryResource;
  }
}
