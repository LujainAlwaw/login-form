export const InputTypes = {
  TEXT: "text",
  EMAIL: "email",
  PASSWORD: "password",
  NUMBER: "number",
  TEL: "tel",
  CHECKBOX: "checkbox",
  RADIO: "radio",
} as const;

export type InputType = (typeof InputTypes)[keyof typeof InputTypes];

export interface LoginFormValues {
  email: string;
  password: string;
  rememberMe: boolean;
}

export interface FieldConfig {
  name: keyof LoginFormValues;
  type: InputType;
  fieldLabel: string;
  placeholder?: string;
  fieldValue: string | boolean;
  onChangeFunction: (value: string | boolean) => void;
  onBlurFunction: () => void;
  errorMessage?: string;
}