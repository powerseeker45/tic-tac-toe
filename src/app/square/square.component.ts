import { Component, Input } from '@angular/core';
import { required } from '@angular/forms/signals';

@Component({
  imports: [],
  selector: 'app-square',
  template: `
    <p>
      <button> {{ value }}</button>
    </p>
  `,
  styles: [],
})
export class SquareComponent {
  @Input({required: true}) value!: 'X' | 'O';
}
