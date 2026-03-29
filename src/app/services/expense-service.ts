import { computed, Injectable, signal } from '@angular/core';
import { Expense, ExpenseCategory } from '../models/expense';

@Injectable({
  providedIn: 'root',
})
export class ExpenseService {
  expenses = signal<Expense[]>([]);

  categories = signal<string[]>(Object.values(ExpenseCategory));

  totalExpense = computed(() => {
    let total = 0;
    for (const expense of this.expenses()) {
      total += expense.amount;
    }
    return total;
  });

  highestExpense = computed(() => {
    let max = 0;
    for (const expense of this.expenses()) {
      if (expense.amount > max) {
        max = expense.amount
      }
    }
    return max;
  });

  transactionCount = computed(() => this.expenses().length)

  averageExpense = computed(() => this.transactionCount() === 0 ? 0 : this.totalExpense() / this.transactionCount());

  addExpense(newExpense: Expense) {
    newExpense.id = this.generateId();
    this.expenses.update(expenses => [...expenses, newExpense]);
  }

  deleteExpense(id: string) {
    this.expenses.update(expenses => 
      expenses.filter(exp => exp.id !== id)
    );
  }

  generateId() {
    return Date.now().toString();
  }
}
