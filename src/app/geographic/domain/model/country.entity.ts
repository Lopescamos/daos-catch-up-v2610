/**
 * @summary entity class representing a domain model within the application.
 * Stores and manages the main attributes of a business object.
 *
 * @class EntityName
 * @author Kevin Lopez
 */

import { BaseEntity } from '../../../shared/infrastructure/base-entity';

export class Country implements BaseEntity {
  private _id: number;


  constructor(geographicObservatory: { id: number;}) {
    this._id = geographicObservatory.id;

  }

  get id(): number {
    return this._id;
  }


}

