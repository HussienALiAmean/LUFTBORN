export interface FormField {
  key: string;
  label: string;
  type: 'text' | 'select';
  required?: boolean;
  options?: { value: any; label: string }[];
}