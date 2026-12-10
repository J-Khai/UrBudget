export class DomainError extends Error {
    constructor(message: string) {
        super(message);
        this.name = new.target.name;
    }
}


export class InvalidMoneyError extends DomainError {
    constructor(value: number) {
        super(`Money must be a safe integer number of cents, received: ${value}`);
    }
}

export class CurrencyMismatchError extends DomainError {
    readonly leftCurrency: string;
    readonly rightCurrency: string;

    constructor(leftCurrency: string, rightCurrency: string) {
        super(`The currencies must be the same: ${leftCurrency} vs ${rightCurrency}`);
        this.leftCurrency = leftCurrency;
        this.rightCurrency = rightCurrency;
    }
}

export class IllegalStateTransitionError extends DomainError {
    readonly fromState: string;
    readonly action: string;

    constructor(fromState: string, action: string) {
        super(`Invalid state transtion: cannot perfom "${action} while in state ${fromState}`);
        this.fromState = fromState;
        this.action = action;
    }
}