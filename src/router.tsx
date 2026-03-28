import React, { useEffect, useState } from "react";

type RouteProps = {
  path: string;
  component: React.ComponentType;
};

export const Route = ({ path, component }: RouteProps) => {
  return null;
};

type RoutesProps = {
  children: React.ReactElement<RouteProps>[];
};

export const Routes = ({ children }: RoutesProps) => {
  const [path, setPath] = useState(window.location.pathname);

  useEffect(() => {
    const onPopState = () => {
      setPath(window.location.pathname);
    };

    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const match = children.find((child) => child.props.path === path);

  if (!match) return null;

  const Component = match.props.component;
  return <Component />;
};

type LinkProps = {
  to: string;
  children: React.ReactNode;
};

export const Link = ({ to, children }: LinkProps) => {
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    window.history.pushState({}, "", to);
    window.dispatchEvent(new PopStateEvent("popstate"));
  };

  return (
    <a href={to} onClick={handleClick}>
      {children}
    </a>
  );
};
