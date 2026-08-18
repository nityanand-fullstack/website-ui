import type { ElementType, ReactNode } from "react";

type ContainerProps = {
  as?: ElementType;
  className?: string;
  children: ReactNode;
};

/** Page gutter + max width shared by every section (1120px content width). */
export default function Container({
  as: Tag = "div",
  className = "",
  children,
}: ContainerProps) {
  return <Tag className={`container-page ${className}`.trim()}>{children}</Tag>;
}
