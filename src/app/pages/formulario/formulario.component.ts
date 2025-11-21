import { Component } from '@angular/core';

@Component({
  selector: 'app-formulario',
  templateUrl: './formulario.component.html',
  styleUrls: ['./formulario.component.scss'],
  standalone: false
})
export class FormularioComponent {
  formulario = {
    nombre: '',
    email: '',
    paisFavorito: '',
    opinion: '',
    interes: 'medio'
  };

  paises = ['Francia', 'Imperio Austríaco', 'Estados Italianos', 'Estados Alemanes', 'Todos'];

  enviado = false;

  enviarFormulario() {
    if (this.formulario.nombre && this.formulario.opinion) {
      this.enviado = true;
      console.log('Formulario enviado:', this.formulario);


      setTimeout(() => {
        this.enviado = false;
        this.formulario = {
          nombre: '',
          email: '',
          paisFavorito: '',
          opinion: '',
          interes: 'medio'
        };
      }, 3000);
    }
  }
}
