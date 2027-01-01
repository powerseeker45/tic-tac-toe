import { Component, OnInit } from '@angular/core';
import { NgIf, NgForOf } from '@angular/common';
import { SquareComponent } from '../square/square.component';

@Component({
  imports: [NgIf, SquareComponent, NgForOf],
  selector: 'app-board',
  styleUrl: './board.component.scss',
  templateUrl: './board.component.html',
})
export class BoardComponent implements OnInit {

  squares: any[] = [];
  xIsNext: boolean = true;
  winner: string|null = null;

  ngOnInit(): void {
    this.newGame();
  }

  newGame(): void {
    this.squares = Array(9).fill(null);
    this.xIsNext = true;
    this.winner = null;
  }

  get player(): 'X' | 'O' {
    return this.xIsNext ? 'X' : 'O';
  }

  makeMove(idx: number): void {
    if (!this.squares[idx]) {
      this.squares.splice(idx, 1, this.player);
      this.xIsNext = !this.xIsNext;
      this.calculateWinner();
    }
  }

  calculateWinner(): void {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];

    for (const [a, b, c] of lines) {
      if (
        this.squares[a] &&
        this.squares[a] === this.squares[b] &&
        this.squares[a] === this.squares[c]
      ) {
        this.winner = this.squares[a];
        break;
      }
    }
  }
}
