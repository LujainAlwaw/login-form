import styled from "styled-components";

export const CheckboxStyles = styled.div`
  .form-check {
    margin: 0;
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .form-check-label {
    color: var(--text-muted);
    font-size: 12px;
    cursor: pointer;
    user-select: none;
  }

  .field-error {
    margin: 2px 0 0;
    font-size: 11.5px;
    color: var(--error-color);
  }
`;