// Shared build/browser classification. A price format alone is not evidence of current availability.
const rowPattern = /^\| (\d+) \| \[([^\]]+)\]\((\/blog\/[^)]+)\)[^|]*\| ([^|]+) \| ([^|]+) \| ([^|]+) \| <a href="([^"]+)"[^>]+>([^<]+)<\/a> \|$/gm;
export function parseAirportDirectory(markdown) {
  const archiveStart = markdown.indexOf('<details data-airport-archive');
  const archiveEnd = archiveStart < 0 ? -1 : markdown.indexOf('</details>', archiveStart);
  return [...markdown.matchAll(rowPattern)].map(m => ({
    archived: archiveStart >= 0 && m.index > archiveStart && m.index < archiveEnd,
    id: Number(m[1]), name:m[2], href:m[3], price:m[4].trim(),
    sub:m[5].trim(), pack:m[6].trim(), offer:m[7], label:m[8]
  }));
}
const checked = /（\d{1,2}\/\d{1,2} 官网）/;
const historical = /历史|已停止|现价未确认|现价待核|试用|体验|限时|折算|已下架|年付|季付|半年|\/年|\/季/;
export function classifyMonthly(price) {
  if (historical.test(price)) return 'excluded';
  const verified = checked.test(price);
  const regular = price.replace(checked, '').trim();
  const match = regular.match(/^(\d+(?:\.\d+)?)\s*元\s*\d+(?:\.\d+)?\s*G(?:B)?(?:\/月|（月付）|\/30天)(?:（11\/23用户套餐图）)?$/i);
  if (!match || Number(match[1]) > 20) return 'excluded';
  if (verified) return 'verified';
  // Unchecked 30-day plans may be trial packs or a whole-period allowance.
  if (/\/30天/.test(regular)) return 'excluded';
  return 'record';
}
export function classifyPack(pack, price) {
  if (/已停止|历史|现价未确认|现价待核/.test(price) || /历史|未确认|待核/.test(pack)) return 'excluded';
  if (!pack.startsWith('有')) return 'excluded';
  return checked.test(pack) ? 'verified' : 'record';
}
export function matchesAirportFilter(record, filter) {
  const monthly = classifyMonthly(record.price);
  const pack = classifyPack(record.pack, record.price);
  switch(filter) {
    case 'monthly': return monthly === 'verified';
    case 'monthly-records': return monthly !== 'excluded';
    case 'pack': return pack === 'verified';
    case 'pack-records': return pack !== 'excluded';
    case 'subscription': return record.sub === '是' && !/已停止/.test(record.price);
    default: return true;
  }
}
