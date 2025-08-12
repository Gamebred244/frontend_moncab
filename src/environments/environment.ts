// This file can be replaced during build by using the `fileReplacements` array.
// `ng build --prod` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environment = {
  production: false,
  name: 'dev',
  settings: {
    apiUrl: 'http://localhost:9090/MONCABBACK',
    oauthUrl: 'http://localhost:9090/MONCABBACK',
    // apiUrl: 'http://192.168.1.205:8700/SELFRHBACK',
    // oauthUrl: 'http://192.168.1.205:8700/SELFRHBACK',
    oauth: {
      loginUrl: '/oauth/token',
      logoutUrl: '/oauth/token',
      // clientId: 'enovaClientId',
      // secret: 'enov@secret',
      clientId: 'moncabClientId',
      secret: 'monc@b@secret',
    },
  },
};

/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/plugins/zone-error';  // Included with Angular CLI.
