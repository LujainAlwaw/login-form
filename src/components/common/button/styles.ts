import styled from "styled-components";

export const StyledButton = styled.button`
  width: 100%;
  height: 44px;
  border: none;
  border-radius: var(--radius-btn);
  background-color: var(--accent-brown);
  color: #f7efe6;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease, opacity 0.2s ease;

  &:hover:not(:disabled) {
    background-color: var(--accent-brown-hover);
  }

  &:disabled {
    opacity: 0.65;
    cursor: not-allowed;
  }
`;