import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";

export type ButtonVariant = "primary" | "simple";
export type ButtonSize = "md" | "lg";

interface BaseProps {
  /** `primary` es Señal sobre claro y Lima sobre Tinta: el token decide. */
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: ReactNode;
  className?: string;
  children?: ReactNode;
}

type LinkProps = BaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseProps> & {
    href: string;
  };

type NativeButtonProps = BaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps> & {
    href?: undefined;
  };

export type ButtonProps = LinkProps | NativeButtonProps;

const base =
  "inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full font-mono uppercase leading-none whitespace-nowrap transition-[background-color,color,border-color,transform] duration-200 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60";

const sizes: Record<ButtonSize, string> = {
  md: "min-h-11 px-5 text-[0.8125rem]",
  lg: "min-h-13 px-7 text-sm",
};

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-cta text-on-cta hover:bg-[color-mix(in_srgb,var(--color-cta)_86%,var(--color-ink))]",
  simple:
    "border border-line text-ink hover:border-ink hover:bg-ink hover:text-canvas",
};

export function Button({
  variant = "primary",
  size = "md",
  icon,
  className = "",
  children,
  ...props
}: ButtonProps) {
  const classes = `${base} ${sizes[size]} ${variants[variant]} ${className}`;
  const content = (
    <>
      {icon && (
        <span className="shrink-0 text-lg" aria-hidden="true">
          {icon}
        </span>
      )}
      {children}
    </>
  );

  if (props.href !== undefined) {
    return (
      <a className={classes} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {content}
    </button>
  );
}
