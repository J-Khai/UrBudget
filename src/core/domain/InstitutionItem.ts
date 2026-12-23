import {createItemState, ItemState, ItemStatus } from "./ItemState";

export interface InstitutionItemProps {
    id: string;
    institutionId: string;
    institutionName: string;
    status?: ItemStatus;
    errorReason?: string | null;
    syncCursor?: string | null;
    lastSyncedAt?: Date | null;

}

export class InstitutionItem{
    readonly id: string;
    readonly institutionId: string;
    readonly institutionName: string;

    private state: ItemState;
    private _syncCursor: string | null;
    private _lastSyncedAt: Date | null;

    constructor(props: InstitutionItemProps){
        this.id = props.id;
        this.institutionId = props.institutionId;
        this.institutionName = props.institutionName;
        this.state = createItemState(props.status ?? "ACTIVE", props.errorReason ?? null);
        this._syncCursor = props.syncCursor ?? null;
        this._lastSyncedAt = props.lastSyncedAt ?? null;    
    }

    get status(): ItemStatus{
        return this.state.status;
    }

    get errorReason(): string | null{
        return this.state.reason;
    }

    get syncCursor(): string | null{
        return this._syncCursor;
    }

    get lastSyncedAt(): Date | null{
        return this._lastSyncedAt;
    }
    
    canSync(): boolean{
        return this.state.canSync();
    }

    requiresUpdateMode(): boolean{
        return this.state.requiresUpdateMode();
    }

    markNeedsReauth(reason: string): void{
        this.state = this.state.markNeedsReauth(reason);
    }

    beginUpdate(): void{
        this.state = this.state.beginUpdate();
    }

    completeUpdate(): void{
        this.state = this.state.completeUpdate();
    }

    failUpdate(reason: string): void{
        this.state = this.state.failUpdate(reason);
    }

    recordSync(nextCursor: string, syncedAt: Date = new Date()): void{
        this._syncCursor = nextCursor;
        this._lastSyncedAt = syncedAt;
    }
}