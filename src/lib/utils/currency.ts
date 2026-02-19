/**
 * Formats a number as Indian Rupees (INR) with proper numbering system
 * 
 * @param amount - The amount to format
 * @param includeCurrencySymbol - Whether to include the currency symbol (₹)
 * @returns Formatted INR string
 * 
 * Examples:
 * formatINR(1000) -> "₹1,000"
 * formatINR(15000) -> "₹15,000"
 * formatINR(100000) -> "₹1,00,000"
 * formatINR(1500000) -> "₹15,00,000"
 * formatINR(10000000) -> "₹1,00,00,000"
 */
export function formatINR(amount: number, includeCurrencySymbol: boolean = true): string {
  // Check if amount is a valid number
  if (typeof amount !== 'number' || isNaN(amount)) {
    return includeCurrencySymbol ? '₹0' : '0';
  }

  // Convert amount to string and split into integer and decimal parts
  const [integerPart, decimalPart] = amount.toFixed(2).split('.');

  // Format integer part with Indian numbering system
  const formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  
  // For Indian numbering system: replace last comma with ,00, if needed
  let indianFormat = formattedInteger.replace(/(\d)(\d{2},)/, '$1,$2');

  // Handle cases like 1000000 -> 10,00,000
  while (indianFormat.match(/\d{4},/)) {
    indianFormat = indianFormat.replace(/(\d)(\d{3},)/, '$1,$2');
  }

  // Combine with decimal part and currency symbol
  const formattedAmount = `${indianFormat}.${decimalPart}`;
  
  return includeCurrencySymbol ? `₹${formattedAmount}` : formattedAmount;
}

/**
 * Formats a number as Indian Rupees (INR) using Intl.NumberFormat
 * This provides better locale support
 * 
 * @param amount - The amount to format
 * @returns Formatted INR string
 */
export function formatINRIntl(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(amount);
}

/**
 * Parses a formatted INR string to a number
 * 
 * @param formattedString - The formatted INR string
 * @returns The parsed number
 */
export function parseINR(formattedString: string): number {
  // Remove currency symbol and any non-digit characters except decimal point
  const numericString = formattedString.replace(/[^0-9.]/g, '');
  return parseFloat(numericString);
}
