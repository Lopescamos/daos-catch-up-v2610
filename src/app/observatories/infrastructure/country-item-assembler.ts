/**
 * @summary Assembler class responsible for transforming API resources
 * into domain entities and collections.
 *
 * @author Kevin Lopez
 */
import { BaseAssembler } from '../../shared/infrastructure/base-assembler';
import { CountryItem } from '../domain/model/country-item.entity';
import { CountryItemResponse, CountryItemResource } from './country-item-response';

export class CountryItemAssembler implements BaseAssembler<
  CountryItem,
  CountryItemResource,
  CountryItemResponse
> {
  toEntitiesFromResponse(response: CountryItemResponse): CountryItem[] {
    return response.categories.map((resource) =>
      this.toEntityFromResource(resource as CountryItemResource),
    );
  }

  toEntityFromResource(resource: CountryItemResource): CountryItem {
    return new CountryItem({
      id: resource.id,
      observatoryId: resource.observatoryId,
      regionCode: resource.regionCode,
      countryName: resource.countryName,
      officialName: resource.officialName,
      flagUrl: resource.flagUrl,
      area: resource.area,
      population: resource.population,
      startOfWeek: resource.startOfWeek,
      registeredAt: resource.registeredAt,
    });
  }

  toResourceFromEntity(entity: CountryItem): CountryItemResource {
    return {
      id: entity.id,
      observatoryId: entity.observatoryId,
      regionCode: entity.regionCode,
      countryName: entity.countryName,
      officialName: entity.officialName,
      flagUrl: entity.flagUrl,
      area: entity.area,
      population: entity.population,
      startOfWeek: entity.startOfWeek,
      registeredAt: entity.registeredAt,
    } as CountryItemResource;
  }
}
