import { Component, inject } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-page-not-found',
  standalone: true,
  imports: [
    RouterLink,
    TranslatePipe
  ],
  templateUrl: './page-not-found.html',
  styleUrl: './page-not-found.css'
})
/**
 * @summary Shared fallback view displayed when a navigation route
 * is not available in the application routing configuration.
 *
 * @author Kevin Lopez
 */
export class PageNotFound {
  private router = inject(Router);
  protected unavailableRoute = this.router.url;

}
