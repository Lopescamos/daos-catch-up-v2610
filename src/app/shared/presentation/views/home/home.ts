import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { ObservatorySummaryList } from '../../../../observatories/presentation/components/observatory-summary-list/observatory-summary-list';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    TranslatePipe,
    ObservatorySummaryList
  ],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
/**
 * @summary Home view component acting as a presentation shell.
 * Delegates bounded context rendering to feature components.
 *
 * @author Kevin Lopez
 */
export class Home {}
