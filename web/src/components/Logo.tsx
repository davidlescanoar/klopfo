/** The K is a door: its stem is the door, its leg is the light that comes out. The word next to it carries the name. */
export function Logo() {
  return (
    <svg className="logo" viewBox="9 10 50 44" aria-hidden="true">
      <path
        d="M9 54V20.5a10.5 10.5 0 0 1 21 0V54zM21.5 33.5a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0z"
        fill="currentColor"
        fillRule="evenodd"
      />
      <path d="M33.5 32L46 10H59L46.5 32z" fill="currentColor" />
      <path d="M33.5 32L46 54H59L46.5 32z" fill="var(--lamp)" />
    </svg>
  );
}
