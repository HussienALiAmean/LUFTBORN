export const environment = {
  production: false,
  apiUrl: 'http://localhost:5048/api', 
  auth: {
    authority: 'https://adfs.company.com/adfs',
    clientId: 'frontend-spa-client',
    redirectUrl: 'http://localhost:4200',
    postLogoutRedirectUri: 'http://localhost:4200',
    scope: 'openid profile email',
    responseType: 'code',
    silentRenew: true,
    useRefreshToken: true
  }
};