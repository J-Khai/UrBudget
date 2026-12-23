import { Money } from "./Money";

export const TRANSACTION_CATEGORIES = [
    "GROCERIES",
    "DINING",
    "COFFEE",
    "TRANSPORT",
    "UTILITIES",
    "SHOPPING",
    "ENTERTAINMENT",
    "HOUSING",
    "INCOME",
    "TRANSFER",
    "UNCATEGORIZED",
] as const;

export type TransactionCategory = (typeof TRANSACTION_CATEGORIES)[number];

export interface TransactionProps {
    id: string;
    accountId: string;
    externalTransactionId: string;
    postedDate: string; // YYYY-MM-DD
    merchantName: string;
    description: string;
    amount: Money;
    category?: TransactionCategory;
    providerCategory?: string | null;
    pending?: boolean;
}


export class Transaction {
    readonly id: string;
    readonly accountId: string;
    readonly externalTransactionId: string;
    readonly postedDate: string;
    readonly merchantName: string;
    readonly description: string;
    readonly amount: Money;
    readonly category: TransactionCategory;
    readonly providerCategory: string | null;
    readonly pending: boolean;

    constructor(props: TransactionProps) {
        this.id = props.id;
        this.accountId = props.accountId;
        this.externalTransactionId = props.externalTransactionId;
        this.postedDate = props.postedDate;
        this.merchantName = props.merchantName;
        this.description = props.description;
        this.amount = props.amount;
        this.category = props.category ?? "UNCATEGORIZED";
        this.providerCategory = props.providerCategory ?? null;
        this.pending = props.pending ?? false;
    }

    isExpense(): boolean {
        return this.amount.isNegative();
    }
    isIncome(): boolean {
        return this.amount.cents>0;
    }

    withCategory(category: TransactionCategory): Transaction {
        return new Transaction({
            ...this,
            category: category,
        });
    }
}
