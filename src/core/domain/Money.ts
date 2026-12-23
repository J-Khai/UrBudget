import { CurrencyMismatchError, InvalidMoneyError } from "./errors";

export type CurrencyCode = "CAD" | "USD";

export class Money {
    readonly cents: number;
    readonly currency: CurrencyCode;

    private constructor(cents: number, currency: CurrencyCode) {
        if (!Number.isSafeInteger(cents)) {
            throw new InvalidMoneyError(cents);
        }

        this.cents = cents === 0 ? 0 : cents;
        this.currency = currency;
    }

    static fromCents(cents: number, currency: CurrencyCode = "CAD"): Money {
        return new Money(cents, currency)
    }

    static fromMajorUnits(amount: number, currency: CurrencyCode = "CAD"): Money {

        if (!Number.isFinite(amount)) {
            throw new InvalidMoneyError(amount);
        }
        return new Money(Math.round(amount * 100), currency);
    }


    static zero(currency: CurrencyCode = "CAD"): Money {
        return new Money(0, currency);
    }

    add(other: Money): Money {
        this.assertSameCurrency(other);
        return new Money(this.cents + other.cents, this.currency)
    }

    subtract(other: Money): Money {
        this.assertSameCurrency(other);
        return new Money(this.cents - other.cents, this.currency)
    }

    negate(): Money {
        return new Money(-this.cents, this.currency)
    }

    equals(other: Money): boolean {
        return this.cents === other.cents && this.currency === other.currency;
    }

    isNegative(): boolean { return this.cents < 0; }



    format(): string {
        return new Intl.NumberFormat("en-CA", {
            style: "currency",
            currency: this.currency,
        }).format(this.cents / 100);
    }



    private assertSameCurrency(other: Money): void {
        if (this.currency !== other.currency) {
            throw new CurrencyMismatchError(this.currency, other.currency);
        }
    }
}