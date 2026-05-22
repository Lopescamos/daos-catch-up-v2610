import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [TranslatePipe],
  templateUrl: './footer.html',
  styleUrl: './footer.css'
})
/**
 * @summary Shared presentation component responsible for rendering
 * the application footer with internationalized content.
 *
 * @author Kevin Lopez
 */
export class Footer {

}
