/**
 * The companies Ashim's client work is delivered through.
 *
 * A project names them in `agencies`; a known name renders as a link to the
 * company's site. Those links are deliberate: they tie this person to both
 * companies for search engines, and give each company a link from the
 * founder's own site.
 */
export interface Agency {
  name: string;
  url: string;
  /** Schema.org @id, matching the id each company's own site publishes where known. */
  id: string;
}

export const AGENCIES: Agency[] = [
  { name: 'Limi Creatives', url: 'https://limicreatives.com', id: 'https://limicreatives.com/#organization' },
  { name: 'Nomor', url: 'https://nomor.tech', id: 'https://nomor.tech/#organization' },
];

export const findAgency = (name: string): Agency | undefined => {
  const key = name.trim().toLowerCase();
  return AGENCIES.find((agency) => agency.name.toLowerCase() === key);
};
