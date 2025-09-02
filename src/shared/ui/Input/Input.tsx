'use client';

import cn from 'classnames';
import Image from 'next/image';
import { forwardRef, InputHTMLAttributes, useState } from 'react';

import eye from '@/sprites/eye.svg';
import eyeoff from '@/sprites/eyeoff.svg';

import classes from './Input.module.scss';

// Тут омит, потому что ругается тс, когда пытаюсь заменить стандартный обработчик
interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value'> {
  text?: string;
  error?: string;
  value?: string;
  onChange?: (value: string) => void;
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  required?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      text,
      error,
      value,
      onChange,
      checked,
      onCheckedChange,
      type,
      disabled,
      required,
      ...props
    },
    ref
  ) => {
    // Тут сделал и инпут и чекбокс, т.к. приложуха маленькая.
    const [showPassword, setShowPassword] = useState(false);
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (type === 'checkbox') {
        onCheckedChange?.(e.target.checked);
      } else {
        onChange?.(e.target.value);
      }
    };

    const togglePasswordVisibility = () => {
      setShowPassword(!showPassword);
    };

    const inputValue = type === 'checkbox' ? undefined : value;
    const inputChecked = type === 'checkbox' ? checked : undefined;

    return (
      <div className={cn(classes.inputWrapper, className)}>
        <div>
          {text && (
            <span
              className={cn(classes.inputHeader, error && classes.errorHeader)}
            >
              {text}
            </span>
          )}
          {required && <span className={classes.required}>*</span>}
        </div>
        <div className={classes.inputContainer}>
          <input
            type={type}
            ref={ref}
            className={cn(
              classes.input,
              error && classes.errorInput,
              disabled && classes.disabled
            )}
            value={inputValue}
            checked={inputChecked}
            onChange={handleChange}
            disabled={disabled}
            {...props}
          />
          {type === 'password' && (
            <button
              type="button"
              className={cn(
                classes.passwordToggle,
                error && classes.passwordToggle__error
              )}
              onClick={togglePasswordVisibility}
              disabled={disabled}
            >
              {showPassword ? (
                <Image src={eyeoff} alt="" className={classes.eyeIcon} />
              ) : (
                <Image src={eye} alt="" className={classes.eyeIcon} />
              )}
            </button>
          )}
        </div>
        <span className={classes.inputError}>{error}</span>
      </div>
    );
  }
);

Input.displayName = 'Input';
