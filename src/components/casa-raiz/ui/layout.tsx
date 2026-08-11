import type { HTMLAttributes, ReactNode } from "react";

export function Divider({ className = "", ...props }: HTMLAttributes<HTMLHRElement>) {
  return <hr className={`cr-divider ${className}`.trim()} {...props} />;
}

interface EmptyStateProps extends HTMLAttributes<HTMLDivElement> {
  readonly action?: ReactNode;
  readonly description: string;
  readonly title: string;
}

export function EmptyState({
  action,
  className = "",
  description,
  title,
  ...props
}: EmptyStateProps) {
  return (
    <div className={`cr-empty-state ${className}`.trim()} {...props}>
      <span aria-hidden="true" className="cr-empty-state__mark">CR</span>
      <h2>{title}</h2>
      <p>{description}</p>
      {action ? <div className="cr-empty-state__action">{action}</div> : null}
    </div>
  );
}
