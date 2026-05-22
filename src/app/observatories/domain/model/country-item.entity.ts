/**
 * @summary entity class representing a domain model within the application.
 * Stores and manages the main attributes of a business object.
 * @class EntityName
 * @author Kevin Lopez
 */

import { BaseEntity } from '../../../shared/infrastructure/base-entity';

export class CountryItem implements BaseEntity {
  private _id: number;
  private _observatoryId: number;
  private _regionCode: string;
  private _countryName: string;
  private _officialName: string;
  private _flagUrl: string;
  private _area: number;
  private _population: number;
  private _startOfWeek: string;
  private _registeredAt: Date;


  constructor(geographicObservatory: { id: number; observatoryId: number; regionCode: string; countryName: string; officialName: string; flagUrl: string; area: number; population: number; startOfWeek: string; registeredAt: Date }) {
    this._id = geographicObservatory.id;
    this._observatoryId = geographicObservatory.observatoryId;
    this._regionCode = geographicObservatory.regionCode;
    this._countryName = geographicObservatory.countryName;
    this._officialName = geographicObservatory.officialName;
    this._flagUrl = geographicObservatory.flagUrl;
    this._area = geographicObservatory.area;
    this._population = geographicObservatory.population;
    this._startOfWeek = geographicObservatory.startOfWeek;
    this._registeredAt = geographicObservatory.registeredAt;
  }

  get id(): number {
    return this._id;
  }
  get observatoryId(): number {
    return this._observatoryId;
  }
  get regionCode(): string {
    return this._regionCode;
  }
  get countryName(): string {
    return this._countryName;
  }
  get officialName(): string {
    return this._officialName;
  }
  get flagUrl(): string {
    return this._flagUrl;
  }
  get area(): number {
    return this._area;
  }
  get population(): number {
    return this._population;
  }
  get startOfWeek(): string {
    return this._startOfWeek;
  }
  get registeredAt(): Date {
    return this._registeredAt;
  }

}

