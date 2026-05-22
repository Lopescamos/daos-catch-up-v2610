import { Component, inject, input, computed  } from '@angular/core';
import { GeographicObservatory } from '../../../domain/model/geographic-observatory.entity';
import {
  MatCard,
  MatCardContent,
  MatCardFooter,
  MatCardHeader,
  MatCardTitle,
  MatCardSubtitle
} from '@angular/material/card';
import { MatList, MatListItem } from '@angular/material/list';
import { DecimalPipe } from '@angular/common';
import { ObservatoriesStore } from '../../../application/observatories.store';


@Component({
  selector: 'app-observatory-summary-item',
  standalone: true,
  imports: [
    MatCard,
    MatCardHeader,
    MatCardTitle,
    MatCardSubtitle,
    MatCardContent,
    MatCardFooter,
    MatList,
    MatListItem,
    DecimalPipe
  ],
  templateUrl: './observatory-summary-item.html',
  styleUrl: './observatory-summary-item.css'
})
/**
 * @summary Presentation component displaying summarized
 * information about one geographic observatory.
 *
 * @author Kevin Lopez
 */
export class ObservatorySummaryItem {

  protected store = inject(ObservatoriesStore);

  readonly observatory = input.required<GeographicObservatory>();

  countries = computed(() =>
    this.store.getCountriesByObservatoryId(this.observatory().id)
  );
}
