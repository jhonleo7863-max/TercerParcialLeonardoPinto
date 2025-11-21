import { Component } from '@angular/core';

@Component({
  selector: 'app-causas',
  templateUrl: './causas.component.html',
  styleUrls: ['./causas.component.scss'],
  standalone: false
})
export class CausasComponent {
  causas = [
    {
      titulo: 'Crisis Económica',
      descripcion: 'Malas cosechas y crisis financieras generaron hambre y descontento en la población.',
      icono: '💰',
      detalles: ['Crisis agrícola de 1846-1847', 'Alta inflación y desempleo', 'Hambrunas generalizadas']
    },
    {
      titulo: 'Liberalismo Político',
      descripcion: 'Deseo de mayores libertades políticas y constituciones democráticas.',
      icono: '⚖️',
      detalles: ['Demanda de sufragio universal', 'Constituciones liberales', 'Fin del absolutismo']
    },
    {
      titulo: 'Nacionalismo',
      descripcion: 'Movimientos que buscaban la unificación de naciones como Alemania e Italia.',
      icono: '🇪🇺',
      detalles: ['Unificación alemana', 'Unificación italiana', 'Independencia de pueblos oprimidos']
    },
    {
      titulo: 'Influencia Ideológica',
      descripcion: 'Ideas socialistas y republicanistas que inspiraron a las masas.',
      icono: '📚',
      detalles: ['Socialismo utópico', 'Republicanismo', 'Influencia de la Revolución Francesa']
    }
  ];
}
