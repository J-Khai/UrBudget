import {Money} from "./Money";

export type AccountType = "DEPOSITORY" | "CREDIT" | "INVESTMENT" | "LOAN";

export interface AccountProps{
    id: string;
    itemId: string;
    externalAccountId: string;
    name: string;
    mask: string | null;
    type: AccountType;
    subtype: string | null;
    currentBalance: Money;
    availableBalance?: Money | null;
}

export class Account {

    readonly id: string;
    readonly itemId: string;
    readonly externalAccountId: string;
    readonly name: string;
    readonly mask: string | null;
    readonly type: AccountType;
    readonly subtype: string | null;
    readonly currentBalance: Money;
    readonly availableBalance: Money | null;

    constructor(props: AccountProps){
        this.id = props.id;
        this.itemId = props.itemId;
        this.externalAccountId = props.externalAccountId;
        this.name = props.name;
        this.mask = props.mask;
        this.type = props.type;
        this.subtype = props.subtype;
        this.currentBalance = props.currentBalance;
        this.availableBalance = props.availableBalance ?? null;
    }

    isLiability(): boolean{
        return this.type === "CREDIT" || this.type === "LOAN";
    }

    netWorthContribution(): Money{
        if(this.isLiability()){
            return this.currentBalance.negate();
        }   
        return this.currentBalance;
    }   
}

