type ProfileMetaProps = {
  items: string[];
};

export function ProfileMeta({ items }: ProfileMetaProps) {
  return (
    <ul className="profile-meta" aria-label="Profile details">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
