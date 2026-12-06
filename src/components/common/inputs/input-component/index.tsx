import React from "react";
import { Form } from "react-bootstrap";
import  type{ FieldConfig } from "../../../../types/form.types";
import { InputStyles } from "./styles";

interface InputComponentProps {
  itemObject: FieldConfig;
}

const InputComponent: React.FC<InputComponentProps> = ({ itemObject }) => {
  const {
    type,
    name,
    fieldLabel,
    placeholder,
    fieldValue,
    onChangeFunction,
    onBlurFunction,
    errorMessage,
  } = itemObject;

  return (
    <InputStyles>
      <Form.Group className="form-group" controlId={name}>
        <Form.Label className="form-label">{fieldLabel}</Form.Label>
        <Form.Control
          className="form-control"
          name={name}
          type={type}
          placeholder={placeholder}
          value={String(fieldValue ?? "")}
          isInvalid={Boolean(errorMessage)}
          onChange={(e) => onChangeFunction(e.target.value)}
          onBlur={onBlurFunction}
        />
        <p className="field-error" role="alert">
          {errorMessage || ""}
        </p>
      </Form.Group>
    </InputStyles>
  );
};

export default InputComponent;