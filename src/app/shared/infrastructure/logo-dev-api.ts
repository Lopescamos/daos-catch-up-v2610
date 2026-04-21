import {Injectable} from '@angular/core';
import {environment} from '../../../environments/environment';
import {Source} from '../../news/domain/model/source.entity';

@Injectable({
  providedIn: 'root'
})
/**
 * Infrastructure gateway for generating source logo URLs using logo.dev.
 */
export class LogoDevApi {
  /** Base URL for the logo provider API. */
  baseUrl = environment.logoProviderApiBaseUrl;
  /** Publishable API key required by the logo provider. */
  apiKey = environment.logoProviderPublishableKey;

  constructor() {
  }

  /**
   * Builds the logo URL for a source website.
   *
   * @param source - Source entity containing the website URL.
   */
  getUrlToLogo(source: Source) {
    //console.log('getUrlToLogo', source);
    return `${this.baseUrl}${new URL(source.url).hostname}?token=${this.apiKey}`;
  }
}
