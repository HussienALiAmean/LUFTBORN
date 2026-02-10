export interface FormField {
  key: string;
  label: string;
  type: 'text' | 'select';
  options?: { value: any; label: string }[];
}