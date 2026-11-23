declare module "react-easy-emoji" {
  import type {ReactNode} from "react";
  export default function emoji(
    input: string | ReactNode,
    options?: Record<string, unknown>
  ): ReactNode;
}

declare module "colorthief" {
  export function getColorSync(img: HTMLImageElement | null): {
    css: () => string;
  };
}

declare module "*.scss" {
  const classes: Record<string, string>;
  export default classes;
}
