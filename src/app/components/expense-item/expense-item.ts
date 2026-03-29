import { Component, inject, input } from '@angular/core';
import { Expense, ExpenseCategory } from '../../models/expense';
import { CommonModule } from '@angular/common';
import { ExpenseService } from '../../services/expense-service';

@Component({
  selector: 'app-expense-item',
  imports: [CommonModule],
  templateUrl: './expense-item.html',
  styles: ``,
})
export class ExpenseItem {
  expenseService = inject(ExpenseService);
  expense = input<Expense>(
    {
      id: '',
      title: '',
      amount: 0,
      category: ExpenseCategory.Work
    }
  );
}
