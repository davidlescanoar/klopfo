export interface Imprint {
  address: string[];
  email: string;
}

/**
 * The postal address and e-mail for the legal notice. They are set on the host, never in this repository.
 * Null means that the notice is incomplete, so the site must stay out of search engines.
 */
export function readImprint(env: Record<string, string | undefined>): Imprint | null {
  const address = env.IMPRINT_ADDRESS?.trim();
  const email = env.IMPRINT_EMAIL?.trim();
  return address && email ? { address: address.split(/\s*,\s*/), email } : null;
}
