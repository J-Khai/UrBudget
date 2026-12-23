import {Money} from "./Money";
import {DomainError} from "./errors";

export interface BalanceSnapshotProps {
    id: string;
    accountId: string;
    capturedAt: Date;
    balance: Money;
    version : number;
}

export class BalanceSnapshot {
    readonly id: string;
    readonly accountId: string;
    readonly capturedAt: Date;
    readonly balance: Money;
    readonly version : number;

    constructor(props: BalanceSnapshotProps){
        if (!Number.isInteger(props.version) || props.version < 1) {
            throw new DomainError(`BalanceSnapshot version must be a positive integer, received: ${props.version}`);
        }
        this.id = props.id;
        this.accountId = props.accountId;
        this.capturedAt = props.capturedAt;
        this.balance = props.balance;
        this.version = props.version;
    }
}