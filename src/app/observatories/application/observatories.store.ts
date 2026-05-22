/**
 * @summary Application state management store for handling reactive state,
 * data loading, entity synchronization, and communication between
 * presentation and infrastructure layers within a bounded context.
 *
 * @author Kevin Lopez
 */

import {computed, inject, Injectable, signal} from '@angular/core';
import {GeographicObservatory} from '../domain/model/geographic-observatory.entity';
import {ObservatoriesApi} from '../infrastructure/observatories-api';
import {LogoDevApi} from '../../shared/infrastructure/logo-dev-api';

@Injectable({providedIn: 'root'})

export class ObservatoriesStore {

  private geographicObservatoriesSignal = signal<GeographicObservatory[]>([]);
  private observatoriesApi = inject(ObservatoriesApi);
  private logoApi = inject(LogoDevApi);

  readonly sources = computed(() => this.geographicObservatoriesSignal());

  loadGeographicObservatories(): void {
    if (this.geographicObservatoriesSignal().length === 0) {
      this.observatoriesApi.getGeographicObservatories().subscribe(observatories => {
        this.geographicObservatoriesSignal.set(observatories);
      });
    }
  }

}
