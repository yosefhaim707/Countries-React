import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "../../lib/utils";

type ButtonVariant = "default" | "outline" | "ghost" | "secondary";
type ButtonSize = "default" | "sm" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const variantClassMap: Record<ButtonVariant, string> = {
  default: "sc-button--default",
  outline: "sc-button--outline",
  ghost: "sc-button--ghost",
  secondary: "sc-button--secondary",
};

const sizeClassMap: Record<ButtonSize, string> = {
  default: "sc-button--default-size",
  sm: "sc-button--sm",
  lg: "sc-button--lg",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn("sc-button", variantClassMap[variant], sizeClassMap[size], className)}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";

export default Button;
