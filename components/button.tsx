import Link from "next/link";
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ComponentPropsWithoutRef,
  ReactNode,
} from "react";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

type CommonProps = {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  className?: string;
  children: ReactNode;
};

type LinkHref = ComponentPropsWithoutRef<typeof Link>["href"];

type AsLink = CommonProps & {
  href: LinkHref;
} & Omit<
    ComponentPropsWithoutRef<typeof Link>,
    "href" | "className" | "children"
  > &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className" | "children">;

type AsButton = CommonProps & {
  href?: undefined;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">;

export type ButtonProps = AsLink | AsButton;

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-[background-color,color,border-color,transform,box-shadow] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-platzi-green disabled:cursor-not-allowed disabled:opacity-60 aria-busy:cursor-wait";

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-platzi-green text-white shadow-sm hover:brightness-95 active:scale-[0.98]",
  secondary:
    "border border-neutral-airbnb-border bg-white text-platzi-dark hover:bg-neutral-airbnb-soft active:scale-[0.98]",
  ghost:
    "bg-transparent text-platzi-dark hover:bg-neutral-airbnb-soft active:scale-[0.98]",
};

const sizeClasses: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5 text-base",
  lg: "h-12 px-6 text-base",
};

function cn(...parts: Array<string | undefined | false>): string {
  return parts.filter(Boolean).join(" ");
}

function Spinner() {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4 animate-spin"
      viewBox="0 0 24 24"
      fill="none"
    >
      <circle
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeOpacity="0.25"
        strokeWidth="4"
      />
      <path
        d="M22 12a10 10 0 0 1-10 10"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    loading = false,
    className,
    children,
    ...rest
  } = props;

  const classes = cn(base, variantClasses[variant], sizeClasses[size], className);

  if ("href" in rest && rest.href !== undefined) {
    const { href, ...linkRest } = rest;
    const isDisabled = loading || linkRest["aria-disabled"] === true;
    return (
      <Link
        href={href}
        {...linkRest}
        className={classes}
        aria-busy={loading || undefined}
        aria-disabled={isDisabled || undefined}
        tabIndex={isDisabled ? -1 : linkRest.tabIndex}
        onClick={(event) => {
          if (isDisabled) {
            event.preventDefault();
            return;
          }
          linkRest.onClick?.(event);
        }}
      >
        {loading ? <Spinner /> : null}
        {children}
      </Link>
    );
  }

  const buttonRest = rest as Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    "className" | "children"
  >;

  return (
    <button
      type="button"
      {...buttonRest}
      disabled={loading || buttonRest.disabled}
      aria-busy={loading || undefined}
      className={classes}
    >
      {loading ? <Spinner /> : null}
      {children}
    </button>
  );
}

export default Button;
