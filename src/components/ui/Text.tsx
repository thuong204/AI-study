import { Text as RNText, type TextProps as RNTextProps } from 'react-native';

import { cn } from '@/utils';

type TextVariant =
  | 'display'
  | 'title'
  | 'heading'
  | 'subheading'
  | 'body'
  | 'callout'
  | 'caption'
  | 'label';

type TextColor =
  'default' | 'muted' | 'primary' | 'inverse' | 'success' | 'danger';

export interface TextProps extends RNTextProps {
  variant?: TextVariant;
  color?: TextColor;
  weight?: 'regular' | 'medium' | 'semibold' | 'bold';
  center?: boolean;
}

const variantStyles: Record<TextVariant, string> = {
  display: 'text-[34px] font-bold leading-tight tracking-tight',
  title: 'text-[28px] font-bold leading-snug tracking-tight',
  heading: 'text-[22px] font-semibold leading-snug',
  subheading: 'text-[17px] font-semibold leading-snug',
  body: 'text-[16px] leading-relaxed',
  callout: 'text-[15px] font-medium',
  caption: 'text-[13px] leading-normal',
  label: 'text-[11px] font-semibold uppercase tracking-widest',
};

const colorStyles: Record<TextColor, string> = {
  default: 'text-foreground',
  muted: 'text-muted',
  primary: 'text-primary',
  inverse: 'text-white',
  success: 'text-success',
  danger: 'text-danger',
};

const weightStyles = {
  regular: 'font-normal',
  medium: 'font-medium',
  semibold: 'font-semibold',
  bold: 'font-bold',
} as const;

export function Text({
  variant = 'body',
  color = 'default',
  weight,
  center,
  className,
  ...props
}: TextProps) {
  return (
    <RNText
      className={cn(
        variantStyles[variant],
        colorStyles[color],
        weight && weightStyles[weight],
        center && 'text-center',
        className,
      )}
      {...props}
    />
  );
}
