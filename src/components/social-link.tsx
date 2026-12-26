import type { ComponentType, SVGProps } from "react";

type Props = {
  label: string;
  href: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  target?: string;
};

export function SocialLink({
  label,
  href,
  icon: Icon,
  target = "_blank",
}: Props) {
  return (
    <a
      className="social"
      aria-label={label}
      href={href}
      target={target}
      rel="noopener noreferrer"
    >
      <Icon className="size-6 fill-current" />
    </a>
  );
}
