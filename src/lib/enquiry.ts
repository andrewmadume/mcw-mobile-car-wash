export function whatsappUrl(number: string, message: string) {
  const digits = number.replace(/[\s()+-]/g, "");
  return /^[1-9]\d{7,14}$/.test(digits)
    ? `https://wa.me/${digits}?text=${encodeURIComponent(message)}`
    : null;
}
export function enquiryMessage(values: Record<string, string>, kind: string) {
  return (
    `Hello MCW Mobile Car Wash, I would like to make a ${kind} enquiry.\n\n` +
    Object.entries(values)
      .filter(([key, value]) => value && !["website", "consent"].includes(key))
      .map(([key, value]) => `${key.replace(/([A-Z])/g, " $1")}: ${value}`)
      .join("\n") +
    "\n\nPlease confirm service availability, coverage and pricing. I understand this is not a confirmed appointment."
  );
}
export function validateEnquiry(
  values: Record<string, string>,
  required: string[],
) {
  const errors: Record<string, string> = {};
  required.forEach((key) => {
    if (!values[key]?.trim()) errors[key] = "Please complete this field.";
  });
  if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
    errors.email = "Enter a valid email address.";
  for (const key of ["phone", "whatsapp"])
    if (values[key] && !/^\+?[\d\s()-]{7,25}$/.test(values[key]))
      errors[key] = "Enter a valid phone number.";
  if (
    values.preferredDate &&
    values.preferredDate < new Date().toLocaleDateString("en-CA")
  )
    errors.preferredDate = "Choose today or a future date.";
  if (
    values.numberOfVehicles &&
    (!/^\d+$/.test(values.numberOfVehicles) ||
      Number(values.numberOfVehicles) < 1)
  )
    errors.numberOfVehicles = "Enter a positive number of vehicles.";
  if (!values.consent)
    errors.consent = "Please agree before preparing your enquiry.";
  return errors;
}
