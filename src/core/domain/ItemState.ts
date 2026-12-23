import { IllegalStateTransitionError } from "./errors";

export type ItemStatus = "ACTIVE" | "NEEDS_REAUTH" | "UPDATING";

export interface ItemState {
    readonly status: ItemStatus;
    readonly reason: string | null;

    canSync(): boolean;
    requiresUpdateMode(): boolean;

    markNeedsReauth(reason: string): ItemState;
    beginUpdate(): ItemState;
    completeUpdate(): ItemState;
    failUpdate(reason: string): ItemState;
}

export class ActiveItemState implements ItemState{
    readonly status: ItemStatus = "ACTIVE";
    readonly reason: string | null = null;

    canSync(): boolean {
        return true;
    }

    requiresUpdateMode(): boolean {
        return false;
    }

    markNeedsReauth(reason: string): ItemState {
        return new NeedsReauthItemState(reason);
    }

    beginUpdate(): ItemState {
        throw new IllegalStateTransitionError(this.status, "beginUpdate");
    }

    completeUpdate(): ItemState{
        throw new IllegalStateTransitionError(this.status, "completeUpdate");
    }

    failUpdate(_reason: string): ItemState {
        throw new IllegalStateTransitionError(this.status, "failUpdate");
    }
}

export class NeedsReauthItemState implements ItemState{
    readonly status: ItemStatus = "NEEDS_REAUTH";
    readonly reason: string | null;

    constructor(reason: string | null) {
        this.reason = reason;
    }

    requiresUpdateMode(): boolean {
        return true;
    }
    canSync(): boolean {
        return false;
    }

    markNeedsReauth(reason: string): ItemState {
       return new NeedsReauthItemState(reason);
    }

    beginUpdate(): ItemState {
        return new UpdatingItemState();
    }

    completeUpdate(): ItemState{
        throw new IllegalStateTransitionError(this.status, "completeUpdate");
    }

    failUpdate(_reason: string): ItemState {
        throw new IllegalStateTransitionError(this.status, "failUpdate");
    }
}

export class UpdatingItemState implements ItemState{
    readonly status : ItemStatus = "UPDATING"
    readonly reason: string | null = null;
    canSync(): boolean {
        return false;
    }
    markNeedsReauth(_reason: string): ItemState {
        throw new IllegalStateTransitionError(this.status, "markNeedsReauth");
    }

    beginUpdate(): ItemState {
        throw new IllegalStateTransitionError(this.status, "beginUpdate");
    }
    requiresUpdateMode(): boolean {
        return false;
    }

    completeUpdate(): ItemState{
        return new ActiveItemState();
    }
    failUpdate(reason: string): ItemState {
        return new NeedsReauthItemState(reason);
    }

}

export function createItemState(status: ItemStatus, reason : string | null): ItemState {
    switch (status) {
        case "ACTIVE":
            return new ActiveItemState();
        case "NEEDS_REAUTH":
            return new NeedsReauthItemState(reason);
        case "UPDATING":
            return new UpdatingItemState();
        default:
            throw new Error(`Unknown status: ${status}`);
    }
}