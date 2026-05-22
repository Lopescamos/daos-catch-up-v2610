import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    TranslatePipe
  ],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
/**
 * @summary Home view component displaying the main landing
 * content and introductory information for the application.
 *
 * @author Kevin Lopez
 */
export class Home {

}
