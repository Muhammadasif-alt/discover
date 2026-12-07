import { cn } from "cn";

/** Page-width wrapper. The spacing lives in the `container-x` utility in globals.css. */
export function Container({ className, children }: React.ComponentProps<"div">) {
  return <div className={cn("container-x", className)}>{children}</div>;
}
