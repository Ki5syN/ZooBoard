import type { RouterLinkProps } from "@/shared/types";
import type { MouseEvent } from "react";

const RouterLink = (props: RouterLinkProps) => {
  const { to, children, ...rest } = props;

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    window.history.pushState({}, "", to);
    window.dispatchEvent(new PopStateEvent("popstate"));
  };

  return (
    <a href="{to}" onClick={handleClick} {...rest}>
      {children}
    </a>
  );
};

export default RouterLink;
