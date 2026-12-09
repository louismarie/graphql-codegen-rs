// Minimal strict TypeScript declaration stub for Vue 3 Composition API `Ref<T>`.
export interface Ref<T = any> {
  value: T;
}

export function ref<T>(value: T): Ref<T>;
export function computed<T>(getter: () => T): Readonly<Ref<T>>;
