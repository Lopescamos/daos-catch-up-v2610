/**
 * @summary entity class representing a domain model within the application.
 * Stores and manages the main attributes of a business object.
 *
 * @class EntityName
 * @author Kevin Lopez
 */

import { BaseEntity } from '../../../shared/infrastructure/base-entity';

export class GeographicObservatory implements BaseEntity {
  private _id: number;
  private _name: string;
  private _regionCode: string;

  constructor(geographicObservatory: { id: number; name: string; regionCode: string }) {
    this._id = geographicObservatory.id;
    this._name = geographicObservatory.name;
    this._regionCode = geographicObservatory.regionCode;
  }

  get id(): number {
    return this._id;
  }
  set id(value: number) {
    this._id = value;
  }
  get name(): string {
    return this._name;
  }
  set name(value: string) {
    this._name = value;
  }
  get regionCode(): string {
    return this._regionCode;
  }
  set regionCode(value: string) {
    this._regionCode = value;
  }

}

