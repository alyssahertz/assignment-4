import { Component, inject } from '@angular/core';
import { ExpenseService } from '../../services/expense-service';


@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styles: ``,
})
export class Dashboard {
  expenseService = inject(ExpenseService);
}
