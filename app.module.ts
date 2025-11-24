

import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';



import { LivroDadosComponent } from './livro-dados/livro-dados'; 

const routes: Routes = [
  { path: 'dados', component: LivroDadosComponent},
  { path: '', redirectTo: 'lista', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
// ESSA CLASSE PRECISA SER EXPORTADA!
export class AppRoutingModule { }