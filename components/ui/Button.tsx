import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl border border-transparent text-sm font-medium whitespace-nowrap transition-all duration-200 outline-none select-none focus-visible:ring-2 focus-visible:ring-[#10B981]/60 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-[#10B981] text-[#060A10] font-semibold shadow-sm shadow-[#10B981]/25 hover:bg-[#34D399]",
        outline:
          "border-slate-300 bg-white text-slate-900 hover:border-[#10B981]/60 dark:border-[#1E293B] dark:bg-[#0D1420] dark:text-[#F1F5F9] dark:hover:border-[#10B981]/60 dark:hover:bg-[#131C2B]",
        secondary:
          "border-slate-300 bg-slate-100 text-slate-900 hover:border-[#818CF8]/60 dark:border-[#1E293B] dark:bg-[#131C2B] dark:text-[#F1F5F9] dark:hover:border-[#818CF8]/60",
        ghost:
          "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-[#94A3B8] dark:hover:bg-white/5 dark:hover:text-[#F1F5F9]",
        link: "text-[#10B981] underline-offset-4 hover:underline",
      },
      size: {
        default: "h-11 px-5 py-2.5",
        sm: "h-9 px-3.5 text-xs",
        lg: "h-12 px-6 text-base",
        icon: "size-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

type CommonProps = VariantProps<typeof buttonVariants> & {
  className?: string;
  children?: React.ReactNode;
};

type AnchorButtonProps = CommonProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type NativeButtonProps = CommonProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

export type ButtonProps = AnchorButtonProps | NativeButtonProps;

export function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonProps) {
  const classes = cn(buttonVariants({ variant, size, className }));

  if ("href" in props && props.href !== undefined) {
    const { href, ...anchorProps } = props as AnchorButtonProps;
    return <a href={href} className={classes} {...anchorProps} />;
  }

  return <button type="button" className={classes} {...(props as NativeButtonProps)} />;
}

export { buttonVariants };
export default Button;
