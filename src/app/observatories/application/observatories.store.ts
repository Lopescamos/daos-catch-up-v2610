/**
 * @summary Application state management store for handling reactive state,
 * data loading, entity synchronization, and communication between
 * presentation and infrastructure layers within a bounded context.
 *
 * @author Kevin Lopez
 */

import {computed, inject, Injectable, signal} from '@angular/core';
import {GeographicObservatory} from '../domain/model/geographic-observatory.entity';
import {CountryItem} from '../domain/model/country-item.entity';
import {ObservatoriesApi} from '../infrastructure/observatories-api';
import {LogoDevApi} from '../../shared/infrastructure/logo-dev-api';

@Injectable({providedIn: 'root'})

export class ObservatoriesStore {

  private geographicObservatoriesSignal = signal<GeographicObservatory[]>([]);
  private countryItemsSignal = signal<CountryItem[]>([]);
  private observatoriesApi = inject(ObservatoriesApi);

  private logoApi = inject(LogoDevApi);

  readonly sources = computed(() => this.geographicObservatoriesSignal());
  readonly countries = computed(() => this.countryItemsSignal());

  loadGeographicObservatories(): void {
    if (this.geographicObservatoriesSignal().length === 0) {
      this.observatoriesApi.getGeographicObservatories().subscribe(observatories => {
        this.geographicObservatoriesSignal.set(observatories);
      });
    }
  }

  loadCountryItems(): void {
    if (this.countryItemsSignal().length === 0) {
      this.observatoriesApi.getCountryItems().subscribe(countries => {
        this.countryItemsSignal.set(countries);
      });
    }
  }

  getCountriesByObservatoryId(observatoryId: number): CountryItem[] {
    return this.countryItemsSignal().filter(country =>
      country.observatoryId === observatoryId
    );
  }

  getTotalRegisteredCountries(observatoryId: number): number {
    return this.getCountriesByObservatoryId(observatoryId).length;
  }

  getAccumulatedPopulation(observatoryId: number): number {
    return this.getCountriesByObservatoryId(observatoryId)
      .reduce((total, country) => total + country.population, 0);
  }



}
