import { Component } from '@angular/core';
import { ListaComponent } from './productos/lista/lista.component';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HttpClientModule, ListaComponent],
  templateUrl: './app.component.html'
})
export class AppComponent {}
