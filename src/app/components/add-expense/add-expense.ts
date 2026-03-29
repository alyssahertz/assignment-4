import { Component, inject } from '@angular/core';
import { ExpenseService } from '../../services/expense-service';
import { ExpenseCategory } from '../../models/expense';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-expense',
  imports: [FormsModule],
  templateUrl: './add-expense.html',
  styles: ``,
})
export class AddExpense {
  expenseService = inject(ExpenseService);
  categories = Object.values(ExpenseCategory);

  id = 0;
  title = '';
  amount = 0;
  category: ExpenseCategory = ExpenseCategory.Work;

  addExpense() {
    this.expenseService.addExpense({
      id: this.expenseService.generateId(),
      title: this.title,
      amount: this.amount,
      category: this.category as ExpenseCategory
    })

    this.id = 0;
    this.title = '';
    this.amount = 0;
    this.category = ExpenseCategory.Work;
  }
}
