import {
  Controller,
  type Control,
  type FieldPath,
  type FieldValues,
} from 'react-hook-form';

import { Input, type InputProps } from './Input';

export interface ControlledInputProps<T extends FieldValues> extends Omit<
  InputProps,
  'value' | 'onChangeText' | 'onBlur'
> {
  control: Control<T>;
  name: FieldPath<T>;
}

/** Bridges the presentational <Input /> to React Hook Form. */
export function ControlledInput<T extends FieldValues>({
  control,
  name,
  ...inputProps
}: ControlledInputProps<T>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { value, onChange, onBlur }, fieldState }) => (
        <Input
          value={value as string}
          onChangeText={onChange}
          onBlur={onBlur}
          error={fieldState.error?.message}
          {...inputProps}
        />
      )}
    />
  );
}
