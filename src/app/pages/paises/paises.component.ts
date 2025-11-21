import { Component } from '@angular/core';

@Component({
  selector: 'app-paises',
  templateUrl: './paises.component.html',
  styleUrls: ['./paises.component.scss'],
  standalone: false
})
export class PaisesComponent {
  paises = [
    {
      nombre: 'Francia',
      fecha: 'Febrero 1848',
      lider: 'Alfonso de Lamartine',
      resultado: 'Éxito inicial, Segunda República',
      imagen: 'https://www.google.com/imgres?q=la%20revolucion%201848%20imagenescausas%20en%20pnj%20la%20imajen%20&imgurl=https%3A%2F%2Feducahistoria.com%2Fwp-content%2Fuploads%2F2024%2F08%2Fportada-revolucionesprimavera.jpg&imgrefurl=https%3A%2F%2Feducahistoria.com%2Fla-europa-revolucionaria-1789-1848%2F&docid=rGa-INruGIDRKM&tbnid=10FYrcGB-JG3_M&vet=12ahUKEwirmtL-iYSRAxURGbkGHTW-OYoQM3oECFcQAA..i&w=2252&h=1496&hcb=2&ved=2ahUKEwirmtL-iYSRAxURGbkGHTW-OYoQM3oECFcQAA',
      bandera: '🇫🇷',
      descripcion: 'Comenzó con la abdicación de Luis Felipe I y estableció la Segunda República Francesa'
    },
    {
      nombre: 'Imperio Austríaco',
      fecha: 'Marzo 1848',
      lider: 'Lajos Kossuth (Hungría)',
      resultado: 'Reprimida',
      imagen: 'https://www.google.com/imgres?q=la%20revolucion%201848%20imagenescausas%20en%20pnj%20la%20imajen%20&imgurl=https%3A%2F%2Fwww.cinconoticias.com%2Fwp-content%2Fuploads%2Frevoluciones-liberales.jpg&imgrefurl=https%3A%2F%2Fwww.cinconoticias.com%2Frevoluciones-liberales%2F&docid=2q9QRgghtuQ1LM&tbnid=TpPW8Pzp2Bi9kM&vet=12ahUKEwirmtL-iYSRAxURGbkGHTW-OYoQM3oECCMQAA..i&w=696&h=580&hcb=2&ved=2ahUKEwirmtL-iYSRAxURGbkGHTW-OYoQM3oECCMQAA',
      bandera: '🇦🇹',
      descripcion: 'Levantamientos en Viena, Praga, Budapest y otras ciudades del imperio'
    },
    {
      nombre: 'Estados Italianos',
      fecha: 'Enero 1848',
      lider: 'Carlos Alberto de Cerdeña',
      resultado: 'Reprimida',
      imagen: 'hhttps://www.google.com/imgres?q=la%20revolucion%201848%20imagenescausas%20en%20pnj%20la%20imajen%20&imgurl=https%3A%2F%2Fmuchahistoria.com%2Fwp-content%2Fuploads%2F2020%2F08%2Frevoluciones-burguesas-1848.jpg&imgrefurl=https%3A%2F%2Fmuchahistoria.com%2Frevoluciones-burguesas%2F&docid=HR8IFHtA9rCZ-M&tbnid=Pqtbr9G4xKVxGM&vet=12ahUKEwirmtL-iYSRAxURGbkGHTW-OYoQM3oECDkQAA..i&w=700&h=400&hcb=2&ved=2ahUKEwirmtL-iYSRAxURGbkGHTW-OYoQM3oECDkQAA',
      bandera: '🇮🇹',
      descripcion: 'Revueltas en Nápoles, Roma, Venecia y Milán buscando unificación'
    },
    {
      nombre: 'Estados Alemanes',
      fecha: 'Marzo 1848',
      lider: 'Parlamento de Frankfurt',
      resultado: 'Reprimida',
      imagen: 'https://www.google.com/imgres?q=la%20revolucion%201848%20imagenescausas%20en%20pnj%20la%20imajen%20&imgurl=https%3A%2F%2Fmedia.istockphoto.com%2Fid%2F962178940%2Fes%2Fvector%2Freuni%25C3%25B3n-del-club-republicano-en-el-verano-de-1848-berl%25C3%25ADn.jpg%3Fs%3D612x612%26w%3D0%26k%3D20%26c%3DwbBHoUW7eKTRNy1ELv8z57pgL1-kgAXbeVrLLBtEjQQ%3D&imgrefurl=https%3A%2F%2Fwww.istockphoto.com%2Fes%2Filustraciones%2F1848&docid=29JcEre35aTU0M&tbnid=z8lLdqXcauhKiM&vet=12ahUKEwirmtL-iYSRAxURGbkGHTW-OYoQM3oECEkQAA..i&w=612&h=496&hcb=2&ved=2ahUKEwirmtL-iYSRAxURGbkGHTW-OYoQM3oECEkQAA',
      bandera: '🇩🇪',
      descripcion: 'Movimiento por la unificación alemana y constitución liberal'
    }
  ];

  paisSeleccionado: any = null;

  seleccionarPais(pais: any) {
    this.paisSeleccionado = pais;
  }
}
