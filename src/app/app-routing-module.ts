import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { CausasComponent } from './pages/causas/causas.component';
import { PaisesComponent } from './pages/paises/paises.component';
import { FormularioComponent } from './pages/formulario/formulario.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'causas', component: CausasComponent },
  { path: 'paises', component: PaisesComponent },
  { path: 'formulario', component: FormularioComponent },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
