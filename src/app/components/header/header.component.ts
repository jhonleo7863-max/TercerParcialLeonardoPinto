import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  standalone: false
})
export class HeaderComponent {
  title = 'Revoluciones de 1848';

  menuItems = [
    { path: '', label: 'Inicio' },
    { path: 'causas', label: 'Causas' },
    { path: 'paises', label: 'Países' },
    { path: 'formulario', label: 'Opinión' }
  ];
}
