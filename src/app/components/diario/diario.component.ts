import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { FormsModule } from '@angular/forms'; 
import { DiarioService } from '../../services/diario.service';
import { Entrada } from '../../models/entrada';

@Component({
  selector: 'app-diario',
  standalone: true,
  // 1. IMPORTACIONES: Le decimos al componente qué herramientas usar.
  imports: [CommonModule, FormsModule], 
  templateUrl: './diario.component.html',
  styleUrl: './diario.component.css'
})
export class DiarioComponent implements OnInit {
  
  // 2. PROPIEDADES (ESTADO): Variables que guardan la información en pantalla.
  texto: string = ''; // Lo que el usuario escribe.
  humorSeleccionado: string = 'feliz'; // Humor por defecto (en minúsculas como tu backend).
  fechaActual: Date = new Date(); 
  
  // Lista de humores exacta a la de tu Backend.
  listaHumores: string[] = ['feliz', 'triste', 'ansioso', 'enojado', 'relajado'];

  // Array donde guardaremos las notas que traigamos del servidor.
  notasHistorial: Entrada[] = [];

  // 3. INYECCIÓN DE DEPENDENCIAS: Traemos el "servicio cartero".
  constructor(private diarioService: DiarioService) {}

  // 4. CICLO DE VIDA: Se ejecuta apenas carga la página.
  ngOnInit(): void {
    this.cargarNotas();
  }

  // 5. MÉTODOS (ACCIONES)
  
  // Trae las notas de Node.js
  cargarNotas() {
    this.diarioService.obtenerEntradas().subscribe({
      next: (data) => {
        this.notasHistorial = data; // Guardamos las notas recibidas
      },
      error: (err) => console.error('Error al obtener notas:', err)
    });
  }

  // Se ejecuta al hacer clic en "Guardar"
  guardar() {
    // Validación de seguridad (200 caracteres)
    if (this.texto.length > 200 || this.texto.length === 0) return;

    // Creamos el objeto "paquete" siguiendo tu Interface
    const nuevaNota: Entrada = {
      texto: this.texto,
      humor: this.humorSeleccionado
    };

    // Enviamos el paquete al servidor
    this.diarioService.crearEntrada(nuevaNota).subscribe({
      next: (notaRecibida) => {
        this.texto = ''; // Limpiamos el cuadro de texto
        this.cargarNotas(); // Actualizamos la lista de abajo automáticamente
      },
      error: (err) => console.error('Error al guardar:', err)
    });
  }

  // Cambia el humor cuando haces clic en un sticker
  seleccionarHumor(h: string) {
    this.humorSeleccionado = h;
  }
}