import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HistoryList } from './history-list/history-list';

@Component({
  selector: 'app-root',
  imports: [FormsModule, HistoryList],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  num1 = signal<string>('');
  operator = signal<string>('+');
  num2 = signal<string>('');
  history = signal<string[]>([]);
  errorMessage = signal<string>('');

  calculate(): void {
    this.errorMessage.set('');
    const a = parseFloat(this.num1());
    const b = parseFloat(this.num2());
    const op = this.operator().trim();

    if (isNaN(a) || isNaN(b)) {
      this.errorMessage.set('กรุณากรอกตัวเลขให้ครบทั้ง 2 ช่อง');
      return;
    }

    let result: number;
    switch (op) {
      case '+':
        result = a + b;
        break;
      case '-':
        result = a - b;
        break;
      case '*':
        result = a * b;
        break;
      case '/':
        if (b === 0) {
          this.errorMessage.set('ไม่สามารถหารด้วย 0 ได้');
          return;
        }
        result = a / b;
        break;
      default:
        this.errorMessage.set('กรุณากรอก Operator เป็น +, -, * หรือ / เท่านั้น');
        return;
    }

    const record = `${a} ${op} ${b} = ${result}`;
    this.history.update((list) => [...list, record]);
  }
}