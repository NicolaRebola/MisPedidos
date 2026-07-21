import { Component, input, signal } from '@angular/core';

@Component({
  selector: 'app-hello',
  templateUrl: './test.html',
  styleUrl: './test.css',
  standalone: true,
})
export class HelloComponent {
  helpText = input('help');

  show = signal(false);

  toggle() {
    this.show.update((show) => !show);
  }
}