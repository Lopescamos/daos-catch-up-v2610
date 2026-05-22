import { Component, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import {
  MatSidenav,
  MatSidenavContainer,
  MatSidenavContent
} from '@angular/material/sidenav';
import { MatToolbar } from '@angular/material/toolbar';
import { MatIcon } from '@angular/material/icon';
import { MatIconButton } from '@angular/material/button';
import { MatButton } from '@angular/material/button';
import { TranslatePipe } from '@ngx-translate/core';

import { LanguageSwitcher } from '../language-switcher/language-switcher';
import { Footer } from '../footer/footer';
import { LogoDevApi } from '../../../infrastructure/logo-dev-api';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [
    RouterOutlet,
    RouterLink,
    MatSidenavContainer,
    MatSidenav,
    MatSidenavContent,
    MatToolbar,
    MatIcon,
    MatIconButton,
    MatButton,
    TranslatePipe,
    LanguageSwitcher,
    Footer
  ],
  templateUrl: './layout.html',
  styleUrl: './layout.css'
})
/**
 * @summary Shared layout template component containing
 * a toolbar, sidenav container, navigation options,
 * router outlet, language switcher, and footer.
 *
 * @author Kevin Lopez
 */
export class Layout {

  private logoApi = inject(LogoDevApi);

  protected logoUrl = this.logoApi.getUrlToLogo('https://www.sago-observatory.org');

}
