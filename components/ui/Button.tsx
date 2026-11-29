import clsx from 'clsx';

const Button = ({
  children,
  as: Component = 'button',
  className,
  ...rest
}: {
  children: React.ReactNode;
  as?: React.ElementType;
  className?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: any;
}) => (
  <Component
    className={clsx(
      'bg-ink text-paper inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium no-underline',
      'transition-[transform,opacity] duration-150 hover:opacity-85 active:translate-y-px',
      className
    )}
    {...rest}
  >
    {children}
  </Component>
);

export default Button;
