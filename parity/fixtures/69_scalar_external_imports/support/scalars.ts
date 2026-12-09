export type DateTime = string & { readonly __brand: 'DateTime' };
export type UuidBrand = string & { readonly __brand: 'UUID' };
export interface MoneyInput {
  cents: number;
  currency: string;
}
export interface MoneyOutput {
  cents: number;
  currency: string;
  formatted: string;
}
