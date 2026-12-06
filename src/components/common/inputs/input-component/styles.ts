import styled from "styled-components";

export const InputStyles = styled.div`
  .form-group {
    margin-bottom: 4px;
  }

  .form-label {
    display: block;
    margin-bottom: 6px;
    font-size: 13px;
    font-weight: 500;
    color: var(--text-primary);
  }

  .form-control {
    width: 100%;
    height: 40px;
    padding: 0 12px;
    border-radius: var(--radius-input);
    border: 1px solid var(--border-input);
    background-color: var(--bg-input);
    color: var(--text-primary);
    font-size: 13px;

    &::placeholder {
      color: var(--text-placeholder);
    }

    &:focus {
      outline: none;
      border-color: var(--accent-brown);
      box-shadow: 0 0 0 2px rgba(88, 49, 14, 0.15);
    }
  }

  .field-error {
    min-height: var(--error-slot-height);
    line-height: var(--error-slot-height);
    margin: 2px 0 0;
    font-size: 11.5px;
    color: var(--error-color);
  }
`;