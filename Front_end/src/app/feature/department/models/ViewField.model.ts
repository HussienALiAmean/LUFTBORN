export interface ViewField {
  key: string;
  label: string;
  formatter?: (value: any, model?: any) => string;
}
