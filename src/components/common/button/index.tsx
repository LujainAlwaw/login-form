import React from "react";
import { StyledButton } from "./styles";

interface ButtonProps {
  children: React.ReactNode;
  type?: "button" | "submit" | "reset";
  isLoading?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
}

const ButtonComponent: React.FC<ButtonProps> = ({
  children,
  type = "button",
  isLoading = false,
  disabled = false,
  onClick,
  className = "",
}) => {
  return (
    <StyledButton
      type={type}
      disabled={disabled || isLoading}
      onClick={onClick}
      className={className}
    >
      {isLoading ? "Signing in..." : children}
    </StyledButton>
  );
};

export default ButtonComponent;