const TINTS = 5;

/** The first letter on a soft colour that stays the same for each company, so it is easy to find again. */
export function CompanyMark({ company }: { company: string }) {
  const tint = [...company].reduce((sum, letter) => sum + letter.charCodeAt(0), 0) % TINTS;
  return (
    <span className={`chip tint${tint}`} aria-hidden="true">
      {company[0]}
    </span>
  );
}
