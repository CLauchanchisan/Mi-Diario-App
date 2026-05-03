import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DiarioComponent } from './components/diario/diario.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,DiarioComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'mi-diario-app';
}
