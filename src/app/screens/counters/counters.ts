import { Component, signal } from '@angular/core';
import { Title } from '../../components/shared/title/title';

@Component({
  selector: 'app-counters',
  imports: [Title],
  templateUrl: './counters.html',
  styleUrl: './counters.css',
})
export class Counters {
  count = signal(0);

  increment() {
    this.count.update((number) => number + 1);
  }

  decrement() {
    this.count.update((number) => number - 1);
  }

  reset() {
    this.count.set(0);
  }
}
