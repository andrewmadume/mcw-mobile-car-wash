// Publish verified business information here. Empty values never produce fake links.
export const site = {
  name: "MCW Mobile Car Wash",
  slogan: "We Bring the Shine to You.",
  description: "Convenient, professional mobile car washing and vehicle care.",
  telephone: "",
  whatsapp: "",
  email: "",
  address: "",
  operatingHours: [] as string[],
  serviceAreas: [] as string[],
  social: {} as Record<string, string>,
  // Set after the business approves this policy text and confirms its processes.
  privacyContact: "",
  // Only set to a trusted HTTPS form provider supporting CORS, rate limiting,
  // validation and server-side spam protection. No secrets belong in this file.
  enquiryEndpoint: "",
  testimonials: [] as { name: string; quote: string; service: string }[],
  analyticsId: "",
};
