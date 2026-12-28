export const COUNTRIES = [
  { name: 'Bangladesh', code: '+880', iso: 'BD', flag: '🇧🇩', placeholder: '017xxxxxxxx' },
  { name: 'United States', code: '+1', iso: 'US', flag: '🇺🇸', placeholder: '(555) 000-0000' },
  { name: 'United Kingdom', code: '+44', iso: 'GB', flag: '🇬🇧', placeholder: '7911 123456' },
  { name: 'Canada', code: '+1', iso: 'CA', flag: '🇨🇦', placeholder: '(416) 000-0000' },
  { name: 'Saudi Arabia', code: '+966', iso: 'SA', flag: '🇸🇦', placeholder: '50 123 4567' },
  { name: 'United Arab Emirates', code: '+971', iso: 'AE', flag: '🇦🇪', placeholder: '50 123 4567' },
  { name: 'India', code: '+91', iso: 'IN', flag: '🇮🇳', placeholder: '98765 43210' },
  { name: 'Pakistan', code: '+92', iso: 'PK', flag: '🇵🇰', placeholder: '300 1234567' },
  { name: 'Malaysia', code: '+60', iso: 'MY', flag: '🇲🇾', placeholder: '12-345 6789' },
  { name: 'Singapore', code: '+65', iso: 'SG', flag: '🇸🇬', placeholder: '8123 4567' },
  { name: 'Qatar', code: '+974', iso: 'QA', flag: '🇶🇦', placeholder: '3312 3456' },
  { name: 'Kuwait', code: '+965', iso: 'KW', flag: '🇰🇼', placeholder: '9123 4567' },
  { name: 'Oman', code: '+968', iso: 'OM', flag: '🇴🇲', placeholder: '9123 4567' },
  { name: 'Australia', code: '+61', iso: 'AU', flag: '🇦🇺', placeholder: '412 345 678' },
  { name: 'Germany', code: '+49', iso: 'DE', flag: '🇩🇪', placeholder: '151 12345678' },
  { name: 'France', code: '+33', iso: 'FR', flag: '🇫🇷', placeholder: '6 12 34 56 78' },
  { name: 'Italy', code: '+39', iso: 'IT', flag: '🇮🇹', placeholder: '312 345 6789' },
  { name: 'Spain', code: '+34', iso: 'ES', flag: '🇪🇸', placeholder: '612 34 56 78' },
  { name: 'Netherlands', code: '+31', iso: 'NL', flag: '🇳🇱', placeholder: '6 12345678' },
  { name: 'Poland', code: '+48', iso: 'PL', flag: '🇵🇱', placeholder: '512 345 678' },
  { name: 'Turkey', code: '+90', iso: 'TR', flag: '🇹🇷', placeholder: '532 123 4567' },
  { name: 'Japan', code: '+81', iso: 'JP', flag: '🇯🇵', placeholder: '90 1234 5678' },
  { name: 'South Korea', code: '+82', iso: 'KR', flag: '🇰🇷', placeholder: '10 1234 5678' },
  { name: 'China', code: '+86', iso: 'CN', flag: '🇨🇳', placeholder: '138 0000 0000' },
  { name: 'Brazil', code: '+55', iso: 'BR', flag: '🇧🇷', placeholder: '11 91234-5678' },
  { name: 'South Africa', code: '+27', iso: 'ZA', flag: '🇿🇦', placeholder: '82 123 4567' }
];

export const PROXY_EXIT_NODES = [
  { id: 'auto', name: 'Auto (Lowest Latency / Flaregun)', region: 'Cloudflare Edge', flag: '⚡', latency: '18ms', type: 'Anycast' },
  { id: 'us-east', name: 'US East (AzureServ Virginia)', region: 'North America', flag: '🇺🇸', latency: '68ms', type: 'Residential' },
  { id: 'de-fra', name: 'Germany (Proxium Frankfurt)', region: 'Europe Central', flag: '🇩🇪', latency: '35ms', type: 'Dedicated' },
  { id: 'nl-ams', name: 'Netherlands (Proxium Amsterdam)', region: 'Europe West', flag: '🇳🇱', latency: '38ms', type: 'Dedicated' },
  { id: 'pl-waw', name: 'Poland (Proxium Warsaw)', region: 'Europe East', flag: '🇵🇱', latency: '42ms', type: 'Dedicated' },
  { id: 'uk-lon', name: 'United Kingdom (London Node)', region: 'Europe', flag: '🇬🇧', latency: '45ms', type: 'High-Bandwidth' },
  { id: 'sg-sin', name: 'Singapore (Asia Gateway)', region: 'Asia Pacific', flag: '🇸🇬', latency: '52ms', type: 'Direct Interconnect' }
];
