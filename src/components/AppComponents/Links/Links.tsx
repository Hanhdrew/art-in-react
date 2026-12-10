type LinksProps = {
  links: string[];
};

export function Links({ links }: LinksProps) {
  return (
    <div className="link-container">
      {links.map((item) => (
        <div key={item}>{item}</div>
      ))}
    </div>
  );
}
