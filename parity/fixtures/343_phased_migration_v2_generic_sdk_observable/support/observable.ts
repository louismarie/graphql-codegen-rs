export interface Observable<T> { subscribe(next: (v: T) => void): { unsubscribe(): void }; }
