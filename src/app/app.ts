import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { WorldMap } from './world-map/world-map'; 

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrls: ['./app.css'] 
})
export class App {
  protected title = 'my-angular-app';
}
