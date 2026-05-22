import {Component, inject, OnInit} from '@angular/core';
import {MatGridList, MatGridTile} from '@angular/material/grid-list';
import {ObservatorySummaryItem} from '../observatory-summary-item/observatory-summary-item';
import {ObservatoriesStore} from '../../../application/observatories.store';

@Component({
  selector: 'app-observatory-summary-list',
  standalone: true,
  imports: [
    MatGridList,
    MatGridTile,
    ObservatorySummaryItem
  ],
  templateUrl: './observatory-summary-list.html',
  styleUrl: './observatory-summary-list.css'
})
/**
 * @summary Presentation component responsible for rendering
 * a responsive grid list of observatory summary cards.
 *
 * @author Kevin Lopez
 */
export class ObservatorySummaryList implements OnInit {

  protected store = inject(ObservatoriesStore);

  readonly observatories = this.store.sources();

  ngOnInit(): void {
    this.store.loadGeographicObservatories();
    this.store.loadCountryItems();
  }

}
