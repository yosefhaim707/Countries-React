import { forwardRef, SelectHTMLAttributes } from "react";
import { cn } from "../../lib/utils";

export type SelectProps = SelectHTMLAttributes<HTMLSelectElement>;

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <select ref={ref} className={cn("sc-select", className)} {...props}>
        {children}
      </select>
    );
  }
);

Select.displayName = "Select";

export default Select;
