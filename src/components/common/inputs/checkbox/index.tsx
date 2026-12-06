import React from "react";
import { Form } from "react-bootstrap";
import type { FieldConfig } from "../../../../types/form.types";
import { CheckboxStyles } from "./styles";

interface CheckboxComponentProps {
  itemObject: FieldConfig;
}

const CheckboxComponent: React.FC<CheckboxComponentProps> = ({ itemObject }) => {
  const {
    type,
    name,
    fieldLabel,
    fieldValue,
    onChangeFunction,
    onBlurFunction,
    errorMessage,
  } = itemObject;

  return (
    <CheckboxStyles>
      <Form.Check
        type={type === "radio" ? "radio" : "checkbox"}
        id={name}
        name={name}
        label={fieldLabel}
        checked={Boolean(fieldValue)}
        onChange={(e) => onChangeFunction(e.target.checked)}
        onBlur={onBlurFunction}
      />
      {errorMessage ? (
        <p className="field-error" role="alert">
          {errorMessage}
        </p>
      ) : null}
    </CheckboxStyles>
  );
};

export default CheckboxComponent;