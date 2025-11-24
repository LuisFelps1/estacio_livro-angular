import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';

// ✅ CÓDIGO CORRIGIDO: Removendo as chaves {} na importação.
// Isso assume que o arquivo './app.routes' usa 'export default'.
import routes from './app.routes'; 

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes)
  ]
};
