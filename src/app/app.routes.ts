import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { WorldMap } from './world-map/world-map';

export const routes: Routes = [
  // Redirect root '' to '/map'
  { path: '', redirectTo: '/map', pathMatch: 'full' },

  // Route to /map
  { path: 'map', component: WorldMap },

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
