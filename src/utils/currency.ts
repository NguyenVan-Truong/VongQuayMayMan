/**
 * Parses a currency string into a number.
 * Handles: "10k", "10.000", "50,000", "1tr", "2.5m", etc.
 */
export const parseCurrency = (input: string): number => {
  if (!input) return 0;
  
  const lower = input.toLowerCase().trim();
  const clean = lower.replace(/[^0-9,.]/g, '').replace(',', '.');
  let value = parseFloat(clean);
  
  if (isNaN(value)) return 0;
  
  if (lower.includes('tr') || lower.includes('m')) {
    return value * 1000000;
  }
  
  if (lower.includes('k')) {
    return value * 1000;
  }
  
  // If it's something like "20.000", parseFloat might stop at dot or handle as 20. 
  // But if it's "20000", it's fine.
  // We already removed non-numeric above. 
  // Let's handle the common case where "." is a thousands separator.
  if (clean.includes('.') && clean.split('.').pop()?.length === 3) {
      return parseFloat(clean.replace(/\./g, ''));
  }

  return value;
};
