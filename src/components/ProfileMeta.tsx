import { useAge } from "../hooks/useAge";

type ProfileMetaProps = {
  /** "{age}" is replaced with the current age. */
  items: string[];
};

export function ProfileMeta({ items }: ProfileMetaProps) {
  const age = useAge();

  return (
    <ul className="profile-meta" aria-label="Profile details">
      {items.map((item) => (
        <li key={item}>{item.replace("{age}", String(age))}</li>
      ))}
    </ul>
  );
}
