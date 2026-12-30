import { Link } from "react-router-dom";
import { useLanguage } from "../i18n";

type BackNavProps = {
  label: string;
};

export function BackNav({ label }: BackNavProps) {
  const { pathTo } = useLanguage();

  return (
    <Link className="back-nav" to={pathTo("home")}>
      <span className="back-nav__arrow" aria-hidden="true" />
      <span>{label}</span>
    </Link>
  );
}
