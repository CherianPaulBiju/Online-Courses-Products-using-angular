import { identifierName } from '@angular/compiler';
import { Component } from '@angular/core';

@Component({
  selector: 'app-cards',
  imports: [],
  templateUrl: './cards.html',
  styleUrl: './cards.css',
})
export class Cards {
  cards=[
    {
      id: 1,
      title: 'full stack dev',
      description: 'learn angluralar apis',
      image: 'bsw.jpg'
    },
    {
  id: 2,
      title: 'full stack dev',
      description: 'learn angluralar apis',
      image: 'imca.jpg'
    },
    {
    id: 3,
      title: 'full stack dev',
      description: 'learn angluralar apis',
      image: 'bba.jpg'
    }
  ]
}
