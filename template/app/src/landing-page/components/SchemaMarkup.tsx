// Structured data for the VIVANTIA NOVA corporate landing page.
// The production domain and official legal entity details should be added
// after they have been confirmed by the company.
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "#organization",
      name: "VIVANTIA NOVA",
      description:
        "Corporate organization with divisions covering logistics, medical, construction, and contracts.",
    },
    {
      "@type": "WebSite",
      "@id": "#website",
      name: "VIVANTIA NOVA",
      description:
        "Corporate information and an overview of the VIVANTIA NOVA divisions.",
      publisher: { "@id": "#organization" },
    },
  ],
};

export function SchemaMarkup() {
  return <script type="application/ld+json">{JSON.stringify(schema)}</script>;
}
