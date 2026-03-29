export interface Expense {
    id: string,
    title: string,
    amount: number,
    category: ExpenseCategory
}

export enum ExpenseCategory {
    Work = 'Work',
    Personal = 'Personal',
    Grocery = 'Grocery',
    Utilities = 'Utilities',
    Shopping = 'Shopping',
    Travel = 'Travel',
    Food = 'Food'
}