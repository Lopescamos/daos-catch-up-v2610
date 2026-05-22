/**
 * @summary Infrastructure API service for a bounded context.
 * Provides communication with backend REST endpoints through reusable endpoint clients.
 *
 * @author Kevin Lopez
 */
import { Injectable } from '@angular/core';
import { BaseApi } from '../../shared/infrastructure/base-api';
import { GeographicObservatory } from '../domain/model/geographic-observatory.entity';
import { CountryItem } from '../domain/model/country-item.entity';
import { HttpClient } from '@angular/common/http';
import { GeographicObservatoryApiEndpoint } from './geographic-observatory-api-endpoint';
import { CountryItemApiEndpoint } from './country-item-api-endpoint';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ObservatoriesApi extends BaseApi {
  private readonly geographicObservatoryEndpoint: GeographicObservatoryApiEndpoint;
  private readonly countryItemEndpoint: CountryItemApiEndpoint;

  constructor(http: HttpClient) {
    super();
    this.geographicObservatoryEndpoint = new GeographicObservatoryApiEndpoint(http);
    this.countryItemEndpoint = new CountryItemApiEndpoint(http);
  }

  getGeographicObservatories(): Observable<GeographicObservatory[]> {
    return this.geographicObservatoryEndpoint.getAll();
  }

  getGeographicObservatory(id: number): Observable<GeographicObservatory> {
    return this.geographicObservatoryEndpoint.getById(id);
  }

  createGeographicObservatory(geographicObservatory: GeographicObservatory): Observable<GeographicObservatory> {
    return this.geographicObservatoryEndpoint.create(geographicObservatory);
  }

  updateGeographicObservatory(geographicObservatory: GeographicObservatory): Observable<GeographicObservatory> {
    return this.geographicObservatoryEndpoint.update(geographicObservatory, geographicObservatory.id);
  }

  deleteGeographicObservatory(id: number): Observable<void> {
    return this.geographicObservatoryEndpoint.delete(id);
  }

  getCountryItems(): Observable<CountryItem[]> {
    return this.countryItemEndpoint.getAll();
  }

  getCountryItem(id: number): Observable<CountryItem> {
    return this.countryItemEndpoint.getById(id);
  }

  createCountryItem(countryItem: CountryItem): Observable<CountryItem> {
    return this.countryItemEndpoint.create(countryItem);
  }

  updateCountryItem(countryItem: CountryItem): Observable<CountryItem> {
    return this.countryItemEndpoint.update(countryItem, countryItem.id);
  }

  deleteCountryItem(id: number): Observable<void> {
    return this.countryItemEndpoint.delete(id);
  }

}
