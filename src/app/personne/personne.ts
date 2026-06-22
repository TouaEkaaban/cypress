import {Component, Input} from '@angular/core';
import {FormsModule} from '@angular/forms';


@Component({
  selector: 'app-personne',
  standalone: true,
  templateUrl: './personne.html',
  styleUrl: './personne.css',
  imports: [
    FormsModule
  ]
})
export class Personne {
  // @Input() nom: string = "";
  // @Input() prenom: string = "";
  // @Input() pays: string = " ";
  // @Input() age: string = "" ;
  // @Input() email : string = "" ;
  // Définition des propriétés
  prenom: string = '';
  connecte: boolean = false;

  // Méthode appelée lors de la soumission du formulaire
  connecter() {
    this.connecte = true;
  }
}
