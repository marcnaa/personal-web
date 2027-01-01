import { Link } from "react-router-dom";
import { useLanguage } from "../i18n";
import type { PageId } from "../routes";

type BackNavProps = {
  label: string;
  page: PageId;
};

export function BackNav({ label, page }: BackNavProps) {
  const { pathTo } = useLanguage();

  return (
    <Link className="back-nav" to={pathTo(page)}>
      <span className="back-nav__arrow" aria-hidden="true" />
      <span>{label}</span>
    </Link>
  );
}
