// Format date string to a readable format
export const formatDate = (dateStr: string, options?: Intl.DateTimeFormatOptions): string => {
  try {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', options || { year: 'numeric', month: 'short', day: 'numeric' });
  } catch (err) {
    console.error('Invalid date:', dateStr);
    return dateStr;
  }
};

// Format number as currency
export const formatCurrency = (amount: number, currency = 'USD'): string => {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount);
};

// Calculate the number of days between two dates
export const calculateTripDuration = (startDate: string, endDate: string): number => {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const diffTime = end.getTime() - start.getTime();
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24)); // convert ms to days
};

// Simple email validation
export const isValidEmail = (email: string): boolean => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

// Capitalize first letter of a string
export const capitalize = (str: string): string => {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
};