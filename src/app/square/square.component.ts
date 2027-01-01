import { Component, Input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-square',
  templateUrl: './square.component.html',
  styleUrl: './square.component.scss',
})
export class SquareComponent {
  @Input({ required: true }) value!: 'X' | 'O' | null;
}
