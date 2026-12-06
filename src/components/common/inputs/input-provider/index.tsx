import React from "react";
import {  type FieldConfig, InputTypes } from "../../../../types/form.types";
import CheckboxComponent from "../checkbox";
import InputComponent from "../input-component";

interface InputProviderProps {
  itemObject: FieldConfig;
}

const InputProvider: React.FC<InputProviderProps> = ({ itemObject }) => {
  switch (itemObject.type) {
    case InputTypes.CHECKBOX:
    case InputTypes.RADIO:
      return <CheckboxComponent itemObject={itemObject} />;

    case InputTypes.TEXT:
    case InputTypes.EMAIL:
    case InputTypes.PASSWORD:
    case InputTypes.NUMBER:
    case InputTypes.TEL:
      return <InputComponent itemObject={itemObject} />;

    default:
      return null;
  }
};

export default InputProvider;