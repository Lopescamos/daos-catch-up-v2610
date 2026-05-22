/**
 * @summary Service for generating logo URLs using the Logo.dev API.
 * Builds dynamic logo image URLs based on a domain name.
 *
 * @author Kevin Lopez
 */

import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class LogoDevApi {

  private logoApiUrl = environment.logoDevApiBaseUrl;
  private apiKey = environment.logoPublishableApiKey;
  /**
   * Generates a logo URL from a given domain.
   *
   * @param domain - Website domain or URL.
   * @returns Generated logo image URL.
   */
  getUrlToLogo(domain: string): string {
    return `${this.logoApiUrl}/${new URL(domain).host}?token=${this.apiKey}`;
  }
}
