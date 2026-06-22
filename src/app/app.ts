import {Component, Input, signal} from '@angular/core';
import {FormsModule, NgForm} from '@angular/forms';
import { RatingModule } from 'primeng/rating';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { CascadeSelectModule } from 'primeng/cascadeselect';
import { MessageModule } from 'primeng/message';
import { SelectButtonModule } from 'primeng/selectbutton';
import { ButtonModule } from 'primeng/button';
import {DatePicker} from 'primeng/datepicker';
import {Personne} from './personne/personne';



@Component({
  selector: 'app-root',
  imports: [
    FormsModule,
    Personne
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Mini-Projet-Angular');

}
