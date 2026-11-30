import React from 'react';
import Link, { LinkProps } from 'next/link';
import { getButtonClasses, ButtonVariant, ButtonSize } from './buttonStyles';

interface CTAProps extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  href: LinkProps['href'];
  variant?: ButtonVariant;
  size?: ButtonSize;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  disabled?: boolean;
  external?: boolean;
}

export const CTA: React.FC<CTAProps> = ({
  href,
  children,
  variant = 'primary',
  size = 'md',
  leftIcon,
  rightIcon,
  disabled = false,
  external,
  className = '',
  ...props
}) => {

    // Get the button styles from getButtonClasses
  const classes = getButtonClasses({ variant, size, isDisabled: disabled, className });

  // Detect if the link is external or not
  const isExternal =
    external ??
    (typeof href === 'string' && /^(https?:\/\/|mailto:|tel:)/.test(href));

  const content = (
    // Depending on the if the component has children passed down or it has left/right icons change how the content is rendered.
    <>
      {leftIcon && <span className="inline-flex shrink-0">{leftIcon}</span>}
      {children && <span>{children}</span>}
      {rightIcon && <span className="inline-flex shrink-0">{rightIcon}</span>}
    </>
  );

  // If the link is external
  if (isExternal && typeof href === 'string') {
    return (
      <a
        href={disabled ? undefined : href}
        aria-disabled={disabled || undefined}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        {...props}
      >
        {content}
      </a>
    );
  }

  // If the link is internal
  return (
    <Link
      href={disabled ? '#' : href}
      aria-disabled={disabled || undefined}
      tabIndex={disabled ? -1 : undefined}
      className={classes}
      {...props}
    >
      {content}
    </Link>
  );
};
