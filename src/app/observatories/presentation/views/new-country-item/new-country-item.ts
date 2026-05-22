import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-new-country-item',
  standalone: true,
  imports: [
    TranslatePipe
  ],
  templateUrl: './new-country-item.html',
  styleUrl: './new-country-item.css'
})
/**
 * @summary View component for creating and registering
 * new country items associated with geographic observatories.
 *
 * @author Kevin Lopez
 */
export class NewCountryItem {

}
