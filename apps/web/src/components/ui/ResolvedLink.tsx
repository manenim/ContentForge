import * as React from "react";
import Link from "next/link";
import { isExternalHref, resolveHref } from "@/lib/links";

type ResolvedLinkProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
};

export const ResolvedLink = React.forwardRef<HTMLAnchorElement, ResolvedLinkProps>(
  ({ href, rel, target, ...props }, ref) => {
    const resolvedHref = resolveHref(href);

    if (isExternalHref(resolvedHref)) {
      return (
        <a
          ref={ref}
          href={resolvedHref}
          rel={rel ?? "noreferrer noopener"}
          target={target ?? "_blank"}
          {...props}
        />
      );
    }

    return <Link ref={ref} href={resolvedHref} {...props} />;
  },
);

ResolvedLink.displayName = "ResolvedLink";
