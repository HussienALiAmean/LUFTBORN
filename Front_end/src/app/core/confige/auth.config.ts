
import { OpenIdConfiguration } from 'angular-auth-oidc-client';
import { environment } from '../../../environments/environment';

export const authConfig: OpenIdConfiguration = {
  authority: environment.auth.authority,
  clientId: environment.auth.clientId,
  redirectUrl: environment.auth.redirectUrl,
  postLogoutRedirectUri: environment.auth.postLogoutRedirectUri,
  scope: environment.auth.scope,
  responseType: 'code',
  silentRenew: true,
  useRefreshToken: true
};
