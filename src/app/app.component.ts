import { Component } from '@angular/core';
import { ListaComponent } from './productos/lista/lista.component';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  imports: [ListaComponent]
})
export class AppComponent {}
