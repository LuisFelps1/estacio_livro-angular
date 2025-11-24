import { Routes } from '@angular/router';



// Define o Array de Rotas normalmente
export const routes: Routes = [


  { path: '', redirectTo: 'lista', pathMatch: 'full' } // Corrigido para 'lista'
];

// O mais importante: Exportar o Array de Rotas
// Você pode usar 'export default routes;' ou 'export const routes;'
// Vamos usar 'export default' para que a correção anterior funcione.
export default routes;