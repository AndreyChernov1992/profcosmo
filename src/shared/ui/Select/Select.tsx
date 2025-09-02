import cn from 'classnames';
import React from 'react';

import classes from './Select.module.scss';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps {
  options: SelectOption[];
  value?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  className?: string;
}

// Допустим, что это красивый Select :D

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  (
    { options, value, onChange, disabled = false, className, ...props },
    ref
  ) => {
    const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
      onChange?.(event.target.value);
    };

    return (
      <select
        ref={ref}
        value={value}
        onChange={handleChange}
        disabled={disabled}
        className={cn(classes.select, className)}
        {...props}
      >
        {options.map((option) => (
          <option
            className={classes.option}
            key={option.value}
            value={option.value}
            disabled={option.disabled}
          >
            {option.label}
          </option>
        ))}
      </select>
    );
  }
);

Select.displayName = 'Select';
