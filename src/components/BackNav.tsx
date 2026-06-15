import { Link } from "react-router-dom";

type BackNavProps = {
  label: string;
};

export function BackNav({ label }: BackNavProps) {
  return (
    <Link className="back-nav" to="/">
      <span className="back-nav__arrow" aria-hidden="true" />
      <span>{label}</span>
    </Link>
  );
}
