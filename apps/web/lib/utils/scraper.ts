// libs/utils/scraper.ts
const MOCK_LEADS = [
  { name: 'ABC Marketing', email: 'abc@example.com', phone: '123-456-7890', address: '123 Main St', website: 'abcmktg.com' },
  { name: 'Xeno Agency', email: 'hello@xeno.agency', phone: '987-654-3210', address: '456 Oak Ave', website: 'xeno.agency' }
];

export async function fetchLeads(keywords: string, location: string) {
  if (!process.env.OUTSCRAPER_API_KEY) {
    console.log("Outscraper disabled, using mock data");
    return MOCK_LEADS;
  }

  try {
    const query = `${keywords} in ${location}`;
    const res = await fetch(`https://api.app.outscraper.com/maps/search?query=${encodeURIComponent(query)}`, {
      headers: { 'X-API-KEY': process.env.OUTSCRAPER_API_KEY },
    });

    const data = await res.json();
    return data?.data || MOCK_LEADS;
  } catch (error) {
    console.warn("Outscraper failed, using mock:", error);
    return MOCK_LEADS;
  }
}