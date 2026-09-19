export * from '../pricing';

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength)}...`;
}

export function generateOrderNumber(prefix = 'JS'): string {
  return `${prefix}-${Math.floor(1000 + Math.random() * 9000)}`;
}
