// Holiday Data Fetcher - Collects holiday data from multiple APIs
export interface RawHolidayData {
  date: string;
  name: string;
  country: string;
  region?: string;
  type: string;
  importance: string;
  description?: string;
  isMovable?: boolean;
  source: string;
}

export interface Country {
  code: string;
  name: string;
  regions?: Region[];
}

export interface Region {
  code: string;
  name: string;
}

// Holiday Categories
export const HOLIDAY_CATEGORIES = {
  CIVIL: 'civil',
  RELIGIOUS: 'religious',
  CULTURAL: 'cultural',
  OBSERVANCE: 'observance',
  COMMEMORATIVE: 'commemorative',
  SEASONAL: 'seasonal',
  SPORTS: 'sports',
  ENVIRONMENTAL: 'environmental',
  PROFESSIONAL: 'professional',
  AWARENESS: 'awareness',
} as const;

// Observance Levels
export const OBSERVANCE_LEVELS = {
  FEDERAL: 'federal',
  STATE: 'state',
  LOCAL: 'local',
  OPTIONAL: 'optional',
  CULTURAL: 'cultural',
  INTERNATIONAL: 'international',
  REGIONAL: 'regional',
} as const;

// Affected Sectors
export const AFFECTED_SECTORS = {
  BANKING: 'banking',
  GOVERNMENT: 'government',
  SCHOOLS: 'schools',
  RETAIL: 'retail',
  PRIVATE_SECTOR: 'private_sector',
  HEALTHCARE: 'healthcare',
  TRANSPORTATION: 'transportation',
  HOSPITALITY: 'hospitality',
  POSTAL_SERVICE: 'postal_service',
  FINANCIAL_SERVICES: 'financial_services',
} as const;

// ISO 3166-1 Alpha-2 country codes mapping
// Total: 223 countries (includes all G20, EU, and ASEAN members)
export const COUNTRIES: Country[] = [
  // Major Markets
  { code: 'US', name: 'United States', regions: [
    { code: 'US-AL', name: 'Alabama' }, { code: 'US-AK', name: 'Alaska' },
    { code: 'US-AZ', name: 'Arizona' }, { code: 'US-AR', name: 'Arkansas' },
    { code: 'US-CA', name: 'California' }, { code: 'US-CO', name: 'Colorado' },
    { code: 'US-CT', name: 'Connecticut' }, { code: 'US-DE', name: 'Delaware' },
    { code: 'US-FL', name: 'Florida' }, { code: 'US-GA', name: 'Georgia' },
    { code: 'US-HI', name: 'Hawaii' }, { code: 'US-ID', name: 'Idaho' },
    { code: 'US-IL', name: 'Illinois' }, { code: 'US-IN', name: 'Indiana' },
    { code: 'US-IA', name: 'Iowa' }, { code: 'US-KS', name: 'Kansas' },
    { code: 'US-KY', name: 'Kentucky' }, { code: 'US-LA', name: 'Louisiana' },
    { code: 'US-ME', name: 'Maine' }, { code: 'US-MD', name: 'Maryland' },
    { code: 'US-MA', name: 'Massachusetts' }, { code: 'US-MI', name: 'Michigan' },
    { code: 'US-MN', name: 'Minnesota' }, { code: 'US-MS', name: 'Mississippi' },
    { code: 'US-MO', name: 'Missouri' }, { code: 'US-MT', name: 'Montana' },
    { code: 'US-NE', name: 'Nebraska' }, { code: 'US-NV', name: 'Nevada' },
    { code: 'US-NH', name: 'New Hampshire' }, { code: 'US-NJ', name: 'New Jersey' },
    { code: 'US-NM', name: 'New Mexico' }, { code: 'US-NY', name: 'New York' },
    { code: 'US-NC', name: 'North Carolina' }, { code: 'US-ND', name: 'North Dakota' },
    { code: 'US-OH', name: 'Ohio' }, { code: 'US-OK', name: 'Oklahoma' },
    { code: 'US-OR', name: 'Oregon' }, { code: 'US-PA', name: 'Pennsylvania' },
    { code: 'US-RI', name: 'Rhode Island' }, { code: 'US-SC', name: 'South Carolina' },
    { code: 'US-SD', name: 'South Dakota' }, { code: 'US-TN', name: 'Tennessee' },
    { code: 'US-TX', name: 'Texas' }, { code: 'US-UT', name: 'Utah' },
    { code: 'US-VT', name: 'Vermont' }, { code: 'US-VA', name: 'Virginia' },
    { code: 'US-WA', name: 'Washington' }, { code: 'US-WV', name: 'West Virginia' },
    { code: 'US-WI', name: 'Wisconsin' }, { code: 'US-WY', name: 'Wyoming' },
    { code: 'US-DC', name: 'District of Columbia' }
  ]},
  { code: 'GB', name: 'United Kingdom', regions: [
    { code: 'GB-ENG', name: 'England' }, { code: 'GB-SCT', name: 'Scotland' },
    { code: 'GB-WLS', name: 'Wales' }, { code: 'GB-NIR', name: 'Northern Ireland' }
  ]},
  { code: 'CA', name: 'Canada', regions: [
    { code: 'CA-AB', name: 'Alberta' }, { code: 'CA-BC', name: 'British Columbia' },
    { code: 'CA-MB', name: 'Manitoba' }, { code: 'CA-NB', name: 'New Brunswick' },
    { code: 'CA-NL', name: 'Newfoundland and Labrador' }, { code: 'CA-NS', name: 'Nova Scotia' },
    { code: 'CA-ON', name: 'Ontario' }, { code: 'CA-PE', name: 'Prince Edward Island' },
    { code: 'CA-QC', name: 'Quebec' }, { code: 'CA-SK', name: 'Saskatchewan' },
    { code: 'CA-NT', name: 'Northwest Territories' }, { code: 'CA-NU', name: 'Nunavut' },
    { code: 'CA-YT', name: 'Yukon' }
  ]},
  { code: 'AU', name: 'Australia', regions: [
    { code: 'AU-NSW', name: 'New South Wales' }, { code: 'AU-VIC', name: 'Victoria' },
    { code: 'AU-QLD', name: 'Queensland' }, { code: 'AU-WA', name: 'Western Australia' },
    { code: 'AU-SA', name: 'South Australia' }, { code: 'AU-TAS', name: 'Tasmania' },
    { code: 'AU-ACT', name: 'Australian Capital Territory' }, { code: 'AU-NT', name: 'Northern Territory' }
  ]},
  
  // European Union
  { code: 'DE', name: 'Germany', regions: [
    { code: 'DE-BW', name: 'Baden-Württemberg' }, { code: 'DE-BY', name: 'Bavaria' },
    { code: 'DE-BE', name: 'Berlin' }, { code: 'DE-BB', name: 'Brandenburg' },
    { code: 'DE-HB', name: 'Bremen' }, { code: 'DE-HH', name: 'Hamburg' },
    { code: 'DE-HE', name: 'Hesse' }, { code: 'DE-MV', name: 'Mecklenburg-Vorpommern' },
    { code: 'DE-NI', name: 'Lower Saxony' }, { code: 'DE-NW', name: 'North Rhine-Westphalia' },
    { code: 'DE-RP', name: 'Rhineland-Palatinate' }, { code: 'DE-SL', name: 'Saarland' },
    { code: 'DE-SN', name: 'Saxony' }, { code: 'DE-ST', name: 'Saxony-Anhalt' },
    { code: 'DE-SH', name: 'Schleswig-Holstein' }, { code: 'DE-TH', name: 'Thuringia' }
  ]},
  { code: 'FR', name: 'France', regions: [
    { code: 'FR-ARA', name: 'Auvergne-Rhône-Alpes' }, { code: 'FR-BFC', name: 'Bourgogne-Franche-Comté' },
    { code: 'FR-BRE', name: 'Brittany' }, { code: 'FR-CVL', name: 'Centre-Val de Loire' },
    { code: 'FR-COR', name: 'Corsica' }, { code: 'FR-GES', name: 'Grand Est' },
    { code: 'FR-HDF', name: 'Hauts-de-France' }, { code: 'FR-IDF', name: 'Île-de-France' },
    { code: 'FR-NOR', name: 'Normandy' }, { code: 'FR-NAQ', name: 'Nouvelle-Aquitaine' },
    { code: 'FR-OCC', name: 'Occitanie' }, { code: 'FR-PDL', name: 'Pays de la Loire' },
    { code: 'FR-PAC', name: 'Provence-Alpes-Côte d\'Azur' }
  ]},
  { code: 'IT', name: 'Italy', regions: [
    { code: 'IT-65', name: 'Abruzzo' }, { code: 'IT-77', name: 'Basilicata' },
    { code: 'IT-78', name: 'Calabria' }, { code: 'IT-72', name: 'Campania' },
    { code: 'IT-45', name: 'Emilia-Romagna' }, { code: 'IT-36', name: 'Friuli-Venezia Giulia' },
    { code: 'IT-62', name: 'Lazio' }, { code: 'IT-42', name: 'Liguria' },
    { code: 'IT-25', name: 'Lombardy' }, { code: 'IT-57', name: 'Marche' },
    { code: 'IT-67', name: 'Molise' }, { code: 'IT-21', name: 'Piedmont' },
    { code: 'IT-75', name: 'Apulia' }, { code: 'IT-88', name: 'Sardinia' },
    { code: 'IT-82', name: 'Sicily' }, { code: 'IT-52', name: 'Tuscany' },
    { code: 'IT-32', name: 'Trentino-South Tyrol' }, { code: 'IT-55', name: 'Umbria' },
    { code: 'IT-23', name: 'Valle d\'Aosta' }, { code: 'IT-34', name: 'Veneto' }
  ]},
  { code: 'ES', name: 'Spain', regions: [
    { code: 'ES-AN', name: 'Andalusia' }, { code: 'ES-AR', name: 'Aragon' },
    { code: 'ES-AS', name: 'Asturias' }, { code: 'ES-IB', name: 'Balearic Islands' },
    { code: 'ES-CN', name: 'Canary Islands' }, { code: 'ES-CB', name: 'Cantabria' },
    { code: 'ES-CL', name: 'Castile and León' }, { code: 'ES-CM', name: 'Castilla-La Mancha' },
    { code: 'ES-CT', name: 'Catalonia' }, { code: 'ES-EX', name: 'Extremadura' },
    { code: 'ES-GA', name: 'Galicia' }, { code: 'ES-MD', name: 'Madrid' },
    { code: 'ES-MC', name: 'Murcia' }, { code: 'ES-NC', name: 'Navarre' },
    { code: 'ES-PV', name: 'Basque Country' }, { code: 'ES-RI', name: 'La Rioja' },
    { code: 'ES-VC', name: 'Valencia' }, { code: 'ES-CE', name: 'Ceuta' },
    { code: 'ES-ML', name: 'Melilla' }
  ]},
  { code: 'NL', name: 'Netherlands', regions: [
    { code: 'NL-DR', name: 'Drenthe' }, { code: 'NL-FL', name: 'Flevoland' },
    { code: 'NL-FR', name: 'Friesland' }, { code: 'NL-GE', name: 'Gelderland' },
    { code: 'NL-GR', name: 'Groningen' }, { code: 'NL-LI', name: 'Limburg' },
    { code: 'NL-NB', name: 'North Brabant' }, { code: 'NL-NH', name: 'North Holland' },
    { code: 'NL-OV', name: 'Overijssel' }, { code: 'NL-UT', name: 'Utrecht' },
    { code: 'NL-ZE', name: 'Zeeland' }, { code: 'NL-ZH', name: 'South Holland' }
  ]},
  { code: 'BE', name: 'Belgium', regions: [
    { code: 'BE-VLG', name: 'Flemish Region' }, { code: 'BE-WAL', name: 'Walloon Region' },
    { code: 'BE-BRU', name: 'Brussels' }, { code: 'BE-VAN', name: 'Antwerp' },
    { code: 'BE-VBR', name: 'Flemish Brabant' }, { code: 'BE-VLI', name: 'Limburg' },
    { code: 'BE-VOV', name: 'East Flanders' }, { code: 'BE-VWV', name: 'West Flanders' },
    { code: 'BE-WBR', name: 'Walloon Brabant' }, { code: 'BE-WHT', name: 'Hainaut' },
    { code: 'BE-WLG', name: 'Liège' }, { code: 'BE-WLX', name: 'Luxembourg' },
    { code: 'BE-WNA', name: 'Namur' }
  ]},
  { code: 'AT', name: 'Austria', regions: [
    { code: 'AT-1', name: 'Burgenland' }, { code: 'AT-2', name: 'Carinthia' },
    { code: 'AT-3', name: 'Lower Austria' }, { code: 'AT-4', name: 'Upper Austria' },
    { code: 'AT-5', name: 'Salzburg' }, { code: 'AT-6', name: 'Styria' },
    { code: 'AT-7', name: 'Tyrol' }, { code: 'AT-8', name: 'Vorarlberg' },
    { code: 'AT-9', name: 'Vienna' }
  ]},
  { code: 'CH', name: 'Switzerland', regions: [
    { code: 'CH-ZH', name: 'Zurich' }, { code: 'CH-BE', name: 'Bern' },
    { code: 'CH-LU', name: 'Lucerne' }, { code: 'CH-UR', name: 'Uri' },
    { code: 'CH-SZ', name: 'Schwyz' }, { code: 'CH-OW', name: 'Obwalden' },
    { code: 'CH-NW', name: 'Nidwalden' }, { code: 'CH-GL', name: 'Glarus' },
    { code: 'CH-ZG', name: 'Zug' }, { code: 'CH-FR', name: 'Fribourg' },
    { code: 'CH-SO', name: 'Solothurn' }, { code: 'CH-BS', name: 'Basel-Stadt' },
    { code: 'CH-BL', name: 'Basel-Landschaft' }, { code: 'CH-SH', name: 'Schaffhausen' },
    { code: 'CH-AR', name: 'Appenzell Ausserrhoden' }, { code: 'CH-AI', name: 'Appenzell Innerrhoden' },
    { code: 'CH-SG', name: 'St. Gallen' }, { code: 'CH-GR', name: 'Graubünden' },
    { code: 'CH-AG', name: 'Aargau' }, { code: 'CH-TG', name: 'Thurgau' },
    { code: 'CH-TI', name: 'Ticino' }, { code: 'CH-VD', name: 'Vaud' },
    { code: 'CH-VS', name: 'Valais' }, { code: 'CH-NE', name: 'Neuchâtel' },
    { code: 'CH-GE', name: 'Geneva' }, { code: 'CH-JU', name: 'Jura' }
  ]},
  { code: 'SE', name: 'Sweden', regions: [
    { code: 'SE-K', name: 'Blekinge' }, { code: 'SE-W', name: 'Dalarna' },
    { code: 'SE-X', name: 'Gävleborg' }, { code: 'SE-I', name: 'Gotland' },
    { code: 'SE-N', name: 'Halland' }, { code: 'SE-Z', name: 'Jämtland' },
    { code: 'SE-F', name: 'Jönköping' }, { code: 'SE-H', name: 'Kalmar' },
    { code: 'SE-G', name: 'Kronoberg' }, { code: 'SE-BD', name: 'Norrbotten' },
    { code: 'SE-T', name: 'Örebro' }, { code: 'SE-E', name: 'Östergötland' },
    { code: 'SE-M', name: 'Skåne' }, { code: 'SE-D', name: 'Södermanland' },
    { code: 'SE-C', name: 'Uppsala' }, { code: 'SE-S', name: 'Värmland' },
    { code: 'SE-AC', name: 'Västerbotten' }, { code: 'SE-Y', name: 'Västernorrland' },
    { code: 'SE-U', name: 'Västmanland' }, { code: 'SE-O', name: 'Västra Götaland' },
    { code: 'SE-AB', name: 'Stockholm' }
  ]},
  { code: 'NO', name: 'Norway', regions: [
    { code: 'NO-03', name: 'Oslo' }, { code: 'NO-11', name: 'Rogaland' },
    { code: 'NO-15', name: 'Møre og Romsdal' }, { code: 'NO-18', name: 'Nordland' },
    { code: 'NO-30', name: 'Viken' }, { code: 'NO-34', name: 'Innlandet' },
    { code: 'NO-38', name: 'Vestfold og Telemark' }, { code: 'NO-42', name: 'Agder' },
    { code: 'NO-46', name: 'Vestland' }, { code: 'NO-50', name: 'Trøndelag' },
    { code: 'NO-54', name: 'Troms og Finnmark' }
  ]},
  { code: 'DK', name: 'Denmark', regions: [
    { code: 'DK-84', name: 'Capital Region' }, { code: 'DK-82', name: 'Central Denmark' },
    { code: 'DK-81', name: 'North Denmark' }, { code: 'DK-85', name: 'Zealand' },
    { code: 'DK-83', name: 'Southern Denmark' }
  ]},
  { code: 'FI', name: 'Finland', regions: [
    { code: 'FI-01', name: 'Åland Islands' },
    { code: 'FI-02', name: 'South Karelia' },
    { code: 'FI-03', name: 'South Ostrobothnia' },
    { code: 'FI-04', name: 'South Savo' },
    { code: 'FI-05', name: 'Kainuu' },
    { code: 'FI-06', name: 'Tavastia Proper' },
    { code: 'FI-07', name: 'Central Ostrobothnia' },
    { code: 'FI-08', name: 'Central Finland' },
    { code: 'FI-09', name: 'Kymenlaakso' },
    { code: 'FI-10', name: 'Lapland' },
    { code: 'FI-11', name: 'Pirkanmaa' },
    { code: 'FI-12', name: 'Ostrobothnia' },
    { code: 'FI-13', name: 'North Karelia' },
    { code: 'FI-14', name: 'North Ostrobothnia' },
    { code: 'FI-15', name: 'North Savo' },
    { code: 'FI-16', name: 'Päijät-Häme' },
    { code: 'FI-17', name: 'Satakunta' },
    { code: 'FI-18', name: 'Uusimaa' },
    { code: 'FI-19', name: 'Southwest Finland' }
  ]},
  { code: 'PL', name: 'Poland', regions: [
    { code: 'PL-DS', name: 'Lower Silesian' }, { code: 'PL-KP', name: 'Kuyavian-Pomeranian' },
    { code: 'PL-LU', name: 'Lublin' }, { code: 'PL-LB', name: 'Lubusz' },
    { code: 'PL-LD', name: 'Łódź' }, { code: 'PL-MA', name: 'Lesser Poland' },
    { code: 'PL-MZ', name: 'Masovian' }, { code: 'PL-OP', name: 'Opole' },
    { code: 'PL-PK', name: 'Subcarpathian' }, { code: 'PL-PD', name: 'Podlaskie' },
    { code: 'PL-PM', name: 'Pomeranian' }, { code: 'PL-SL', name: 'Silesian' },
    { code: 'PL-SK', name: 'Świętokrzyskie' }, { code: 'PL-WN', name: 'Warmian-Masurian' },
    { code: 'PL-WP', name: 'Greater Poland' }, { code: 'PL-ZP', name: 'West Pomeranian' }
  ]},
  { code: 'CZ', name: 'Czech Republic' },
  { code: 'HU', name: 'Hungary' }, { code: 'PT', name: 'Portugal' },
  { code: 'GR', name: 'Greece' }, { code: 'IE', name: 'Ireland' },
  
  // Asia-Pacific
  { code: 'JP', name: 'Japan', regions: [
    { code: 'JP-01', name: 'Hokkaido' }, { code: 'JP-02', name: 'Aomori' },
    { code: 'JP-03', name: 'Iwate' }, { code: 'JP-04', name: 'Miyagi' },
    { code: 'JP-05', name: 'Akita' }, { code: 'JP-06', name: 'Yamagata' },
    { code: 'JP-07', name: 'Fukushima' }, { code: 'JP-08', name: 'Ibaraki' },
    { code: 'JP-09', name: 'Tochigi' }, { code: 'JP-10', name: 'Gunma' },
    { code: 'JP-11', name: 'Saitama' }, { code: 'JP-12', name: 'Chiba' },
    { code: 'JP-13', name: 'Tokyo' }, { code: 'JP-14', name: 'Kanagawa' },
    { code: 'JP-15', name: 'Niigata' }, { code: 'JP-16', name: 'Toyama' },
    { code: 'JP-17', name: 'Ishikawa' }, { code: 'JP-18', name: 'Fukui' },
    { code: 'JP-19', name: 'Yamanashi' }, { code: 'JP-20', name: 'Nagano' },
    { code: 'JP-21', name: 'Gifu' }, { code: 'JP-22', name: 'Shizuoka' },
    { code: 'JP-23', name: 'Aichi' }, { code: 'JP-24', name: 'Mie' },
    { code: 'JP-25', name: 'Shiga' }, { code: 'JP-26', name: 'Kyoto' },
    { code: 'JP-27', name: 'Osaka' }, { code: 'JP-28', name: 'Hyogo' },
    { code: 'JP-29', name: 'Nara' }, { code: 'JP-30', name: 'Wakayama' },
    { code: 'JP-31', name: 'Tottori' }, { code: 'JP-32', name: 'Shimane' },
    { code: 'JP-33', name: 'Okayama' }, { code: 'JP-34', name: 'Hiroshima' },
    { code: 'JP-35', name: 'Yamaguchi' }, { code: 'JP-36', name: 'Tokushima' },
    { code: 'JP-37', name: 'Kagawa' }, { code: 'JP-38', name: 'Ehime' },
    { code: 'JP-39', name: 'Kochi' }, { code: 'JP-40', name: 'Fukuoka' },
    { code: 'JP-41', name: 'Saga' }, { code: 'JP-42', name: 'Nagasaki' },
    { code: 'JP-43', name: 'Kumamoto' }, { code: 'JP-44', name: 'Oita' },
    { code: 'JP-45', name: 'Miyazaki' }, { code: 'JP-46', name: 'Kagoshima' },
    { code: 'JP-47', name: 'Okinawa' }
  ]},
  { code: 'CN', name: 'China', regions: [
    { code: 'CN-11', name: 'Beijing' }, { code: 'CN-12', name: 'Tianjin' },
    { code: 'CN-13', name: 'Hebei' }, { code: 'CN-14', name: 'Shanxi' },
    { code: 'CN-15', name: 'Inner Mongolia' }, { code: 'CN-21', name: 'Liaoning' },
    { code: 'CN-22', name: 'Jilin' }, { code: 'CN-23', name: 'Heilongjiang' },
    { code: 'CN-31', name: 'Shanghai' }, { code: 'CN-32', name: 'Jiangsu' },
    { code: 'CN-33', name: 'Zhejiang' }, { code: 'CN-34', name: 'Anhui' },
    { code: 'CN-35', name: 'Fujian' }, { code: 'CN-36', name: 'Jiangxi' },
    { code: 'CN-37', name: 'Shandong' }, { code: 'CN-41', name: 'Henan' },
    { code: 'CN-42', name: 'Hubei' }, { code: 'CN-43', name: 'Hunan' },
    { code: 'CN-44', name: 'Guangdong' }, { code: 'CN-45', name: 'Guangxi' },
    { code: 'CN-46', name: 'Hainan' }, { code: 'CN-50', name: 'Chongqing' },
    { code: 'CN-51', name: 'Sichuan' }, { code: 'CN-52', name: 'Guizhou' },
    { code: 'CN-53', name: 'Yunnan' }, { code: 'CN-54', name: 'Tibet' },
    { code: 'CN-61', name: 'Shaanxi' }, { code: 'CN-62', name: 'Gansu' },
    { code: 'CN-63', name: 'Qinghai' }, { code: 'CN-64', name: 'Ningxia' },
    { code: 'CN-65', name: 'Xinjiang' }
  ]},
  { code: 'KR', name: 'South Korea', regions: [
    { code: 'KR-11', name: 'Seoul' }, { code: 'KR-26', name: 'Busan' },
    { code: 'KR-27', name: 'Daegu' }, { code: 'KR-28', name: 'Incheon' },
    { code: 'KR-29', name: 'Gwangju' }, { code: 'KR-30', name: 'Daejeon' },
    { code: 'KR-31', name: 'Ulsan' }, { code: 'KR-41', name: 'Gyeonggi' },
    { code: 'KR-42', name: 'Gangwon' }, { code: 'KR-43', name: 'North Chungcheong' },
    { code: 'KR-44', name: 'South Chungcheong' }, { code: 'KR-45', name: 'North Jeolla' },
    { code: 'KR-46', name: 'South Jeolla' }, { code: 'KR-47', name: 'North Gyeongsang' },
    { code: 'KR-48', name: 'South Gyeongsang' }, { code: 'KR-49', name: 'Jeju' },
    { code: 'KR-50', name: 'Sejong' }
  ]}, 
  { code: 'IN', name: 'India', regions: [
    { code: 'IN-AN', name: 'Andaman and Nicobar Islands' }, { code: 'IN-AP', name: 'Andhra Pradesh' },
    { code: 'IN-AR', name: 'Arunachal Pradesh' }, { code: 'IN-AS', name: 'Assam' },
    { code: 'IN-BR', name: 'Bihar' }, { code: 'IN-CH', name: 'Chandigarh' },
    { code: 'IN-CT', name: 'Chhattisgarh' }, { code: 'IN-DL', name: 'Delhi' },
    { code: 'IN-GA', name: 'Goa' }, { code: 'IN-GJ', name: 'Gujarat' },
    { code: 'IN-HR', name: 'Haryana' }, { code: 'IN-HP', name: 'Himachal Pradesh' },
    { code: 'IN-JK', name: 'Jammu and Kashmir' }, { code: 'IN-JH', name: 'Jharkhand' },
    { code: 'IN-KA', name: 'Karnataka' }, { code: 'IN-KL', name: 'Kerala' },
    { code: 'IN-LA', name: 'Ladakh' }, { code: 'IN-LD', name: 'Lakshadweep' },
    { code: 'IN-MP', name: 'Madhya Pradesh' }, { code: 'IN-MH', name: 'Maharashtra' },
    { code: 'IN-MN', name: 'Manipur' }, { code: 'IN-ML', name: 'Meghalaya' },
    { code: 'IN-MZ', name: 'Mizoram' }, { code: 'IN-NL', name: 'Nagaland' },
    { code: 'IN-OR', name: 'Odisha' }, { code: 'IN-PY', name: 'Puducherry' },
    { code: 'IN-PB', name: 'Punjab' }, { code: 'IN-RJ', name: 'Rajasthan' },
    { code: 'IN-SK', name: 'Sikkim' }, { code: 'IN-TN', name: 'Tamil Nadu' },
    { code: 'IN-TG', name: 'Telangana' }, { code: 'IN-TR', name: 'Tripura' },
    { code: 'IN-UP', name: 'Uttar Pradesh' }, { code: 'IN-UT', name: 'Uttarakhand' },
    { code: 'IN-WB', name: 'West Bengal' }
  ]},
  { code: 'SG', name: 'Singapore' }, { code: 'HK', name: 'Hong Kong' },
  { code: 'TW', name: 'Taiwan' }, { code: 'TH', name: 'Thailand' },
  { code: 'MY', name: 'Malaysia' }, { code: 'ID', name: 'Indonesia' },
  { code: 'PH', name: 'Philippines' }, { code: 'VN', name: 'Vietnam' },
  { code: 'NZ', name: 'New Zealand' },
  
  // Middle East
  { code: 'SA', name: 'Saudi Arabia' }, { code: 'AE', name: 'United Arab Emirates' },
  { code: 'IL', name: 'Israel' }, { code: 'TR', name: 'Turkey' },
  { code: 'IR', name: 'Iran' }, { code: 'EG', name: 'Egypt' },
  { code: 'JO', name: 'Jordan' }, { code: 'LB', name: 'Lebanon' },
  
  // Latin America
  { code: 'MX', name: 'Mexico', regions: [
    { code: 'MX-AGU', name: 'Aguascalientes' }, { code: 'MX-BCN', name: 'Baja California' },
    { code: 'MX-BCS', name: 'Baja California Sur' }, { code: 'MX-CAM', name: 'Campeche' },
    { code: 'MX-CHP', name: 'Chiapas' }, { code: 'MX-CHH', name: 'Chihuahua' },
    { code: 'MX-COA', name: 'Coahuila' }, { code: 'MX-COL', name: 'Colima' },
    { code: 'MX-DIF', name: 'Mexico City' }, { code: 'MX-DUR', name: 'Durango' },
    { code: 'MX-GUA', name: 'Guanajuato' }, { code: 'MX-GRO', name: 'Guerrero' },
    { code: 'MX-HID', name: 'Hidalgo' }, { code: 'MX-JAL', name: 'Jalisco' },
    { code: 'MX-MEX', name: 'Mexico State' }, { code: 'MX-MIC', name: 'Michoacán' },
    { code: 'MX-MOR', name: 'Morelos' }, { code: 'MX-NAY', name: 'Nayarit' },
    { code: 'MX-NLE', name: 'Nuevo León' }, { code: 'MX-OAX', name: 'Oaxaca' },
    { code: 'MX-PUE', name: 'Puebla' }, { code: 'MX-QUE', name: 'Querétaro' },
    { code: 'MX-ROO', name: 'Quintana Roo' }, { code: 'MX-SLP', name: 'San Luis Potosí' },
    { code: 'MX-SIN', name: 'Sinaloa' }, { code: 'MX-SON', name: 'Sonora' },
    { code: 'MX-TAB', name: 'Tabasco' }, { code: 'MX-TAM', name: 'Tamaulipas' },
    { code: 'MX-TLA', name: 'Tlaxcala' }, { code: 'MX-VER', name: 'Veracruz' },
    { code: 'MX-YUC', name: 'Yucatán' }, { code: 'MX-ZAC', name: 'Zacatecas' }
  ]},
  { code: 'BR', name: 'Brazil', regions: [
    { code: 'BR-AC', name: 'Acre' }, { code: 'BR-AL', name: 'Alagoas' },
    { code: 'BR-AP', name: 'Amapá' }, { code: 'BR-AM', name: 'Amazonas' },
    { code: 'BR-BA', name: 'Bahia' }, { code: 'BR-CE', name: 'Ceará' },
    { code: 'BR-DF', name: 'Federal District' }, { code: 'BR-ES', name: 'Espírito Santo' },
    { code: 'BR-GO', name: 'Goiás' }, { code: 'BR-MA', name: 'Maranhão' },
    { code: 'BR-MT', name: 'Mato Grosso' }, { code: 'BR-MS', name: 'Mato Grosso do Sul' },
    { code: 'BR-MG', name: 'Minas Gerais' }, { code: 'BR-PA', name: 'Pará' },
    { code: 'BR-PB', name: 'Paraíba' }, { code: 'BR-PR', name: 'Paraná' },
    { code: 'BR-PE', name: 'Pernambuco' }, { code: 'BR-PI', name: 'Piauí' },
    { code: 'BR-RJ', name: 'Rio de Janeiro' }, { code: 'BR-RN', name: 'Rio Grande do Norte' },
    { code: 'BR-RS', name: 'Rio Grande do Sul' }, { code: 'BR-RO', name: 'Rondônia' },
    { code: 'BR-RR', name: 'Roraima' }, { code: 'BR-SC', name: 'Santa Catarina' },
    { code: 'BR-SP', name: 'São Paulo' }, { code: 'BR-SE', name: 'Sergipe' },
    { code: 'BR-TO', name: 'Tocantins' }
  ]},
  { code: 'AR', name: 'Argentina', regions: [
    { code: 'AR-A', name: 'Salta' }, { code: 'AR-B', name: 'Buenos Aires' },
    { code: 'AR-C', name: 'Buenos Aires City' }, { code: 'AR-D', name: 'San Luis' },
    { code: 'AR-E', name: 'Entre Ríos' }, { code: 'AR-F', name: 'La Rioja' },
    { code: 'AR-G', name: 'Santiago del Estero' }, { code: 'AR-H', name: 'Chaco' },
    { code: 'AR-J', name: 'San Juan' }, { code: 'AR-K', name: 'Catamarca' },
    { code: 'AR-L', name: 'La Pampa' }, { code: 'AR-M', name: 'Mendoza' },
    { code: 'AR-N', name: 'Misiones' }, { code: 'AR-P', name: 'Formosa' },
    { code: 'AR-Q', name: 'Neuquén' }, { code: 'AR-R', name: 'Río Negro' },
    { code: 'AR-S', name: 'Santa Fe' }, { code: 'AR-T', name: 'Tucumán' },
    { code: 'AR-U', name: 'Chubut' }, { code: 'AR-V', name: 'Tierra del Fuego' },
    { code: 'AR-W', name: 'Corrientes' }, { code: 'AR-X', name: 'Córdoba' },
    { code: 'AR-Y', name: 'Jujuy' }, { code: 'AR-Z', name: 'Santa Cruz' }
  ]},
  { code: 'CL', name: 'Chile' },
  { code: 'CO', name: 'Colombia' }, { code: 'PE', name: 'Peru' },
  { code: 'VE', name: 'Venezuela' }, { code: 'UY', name: 'Uruguay' },
  
  // Africa
  { code: 'ZA', name: 'South Africa' }, { code: 'NG', name: 'Nigeria' },
  { code: 'KE', name: 'Kenya' }, { code: 'MA', name: 'Morocco' },
  { code: 'GH', name: 'Ghana' }, { code: 'DZ', name: 'Algeria' },
  { code: 'TN', name: 'Tunisia' }, { code: 'LY', name: 'Libya' },
  { code: 'SD', name: 'Sudan' }, { code: 'ET', name: 'Ethiopia' },
  { code: 'UG', name: 'Uganda' }, { code: 'TZ', name: 'Tanzania' },
  { code: 'RW', name: 'Rwanda' }, { code: 'BW', name: 'Botswana' },
  { code: 'ZW', name: 'Zimbabwe' }, { code: 'ZM', name: 'Zambia' },
  { code: 'MW', name: 'Malawi' }, { code: 'MZ', name: 'Mozambique' },
  { code: 'MG', name: 'Madagascar' }, { code: 'MU', name: 'Mauritius' },
  { code: 'SC', name: 'Seychelles' }, { code: 'SN', name: 'Senegal' },
  { code: 'CI', name: 'Ivory Coast' }, { code: 'CM', name: 'Cameroon' },
  { code: 'AO', name: 'Angola' }, { code: 'NA', name: 'Namibia' },
  { code: 'CD', name: 'DR Congo' }, { code: 'CG', name: 'Congo' },
  { code: 'GA', name: 'Gabon' }, { code: 'BF', name: 'Burkina Faso' },
  { code: 'ML', name: 'Mali' }, { code: 'NE', name: 'Niger' },
  { code: 'TD', name: 'Chad' }, { code: 'SS', name: 'South Sudan' },
  { code: 'ER', name: 'Eritrea' }, { code: 'DJ', name: 'Djibouti' },
  { code: 'SO', name: 'Somalia' }, { code: 'LS', name: 'Lesotho' },
  { code: 'SZ', name: 'Eswatini' }, { code: 'GM', name: 'Gambia' },
  { code: 'GN', name: 'Guinea' }, { code: 'GW', name: 'Guinea-Bissau' },
  { code: 'LR', name: 'Liberia' }, { code: 'SL', name: 'Sierra Leone' },
  { code: 'BJ', name: 'Benin' }, { code: 'TG', name: 'Togo' },
  { code: 'CV', name: 'Cape Verde' }, { code: 'ST', name: 'Sao Tome and Principe' },
  { code: 'KM', name: 'Comoros' }, { code: 'MR', name: 'Mauritania' },
  { code: 'BI', name: 'Burundi' },
  
  // More European countries
  { code: 'RO', name: 'Romania' }, { code: 'BG', name: 'Bulgaria' },
  { code: 'HR', name: 'Croatia' }, { code: 'SI', name: 'Slovenia' },
  { code: 'SK', name: 'Slovakia' }, { code: 'LT', name: 'Lithuania' },
  { code: 'LV', name: 'Latvia' }, { code: 'EE', name: 'Estonia' },
  { code: 'MT', name: 'Malta' }, { code: 'CY', name: 'Cyprus' },
  { code: 'LU', name: 'Luxembourg' }, { code: 'IS', name: 'Iceland' },
  { code: 'RS', name: 'Serbia' }, { code: 'BA', name: 'Bosnia and Herzegovina' },
  { code: 'MK', name: 'North Macedonia' }, { code: 'AL', name: 'Albania' },
  { code: 'ME', name: 'Montenegro' }, { code: 'MD', name: 'Moldova' },
  { code: 'LI', name: 'Liechtenstein' }, { code: 'MC', name: 'Monaco' },
  { code: 'AD', name: 'Andorra' }, { code: 'SM', name: 'San Marino' },
  { code: 'VA', name: 'Vatican City' }, { code: 'FO', name: 'Faroe Islands' },
  { code: 'GI', name: 'Gibraltar' },
  
  // Eastern Europe & Central Asia
  { code: 'RU', name: 'Russia', regions: [
    { code: 'RU-MOW', name: 'Moscow' }, { code: 'RU-SPE', name: 'Saint Petersburg' },
    { code: 'RU-AD', name: 'Adygea' }, { code: 'RU-AL', name: 'Altai' },
    { code: 'RU-ALT', name: 'Altai Krai' }, { code: 'RU-AMU', name: 'Amur Oblast' },
    { code: 'RU-ARK', name: 'Arkhangelsk Oblast' }, { code: 'RU-AST', name: 'Astrakhan Oblast' },
    { code: 'RU-BA', name: 'Bashkortostan' }, { code: 'RU-BEL', name: 'Belgorod Oblast' },
    { code: 'RU-BRY', name: 'Bryansk Oblast' }, { code: 'RU-BU', name: 'Buryatia' },
    { code: 'RU-CE', name: 'Chechen Republic' }, { code: 'RU-CHE', name: 'Chelyabinsk Oblast' },
    { code: 'RU-CHU', name: 'Chukotka' }, { code: 'RU-CU', name: 'Chuvashia' },
    { code: 'RU-DA', name: 'Dagestan' }, { code: 'RU-IRK', name: 'Irkutsk Oblast' },
    { code: 'RU-IVA', name: 'Ivanovo Oblast' }, { code: 'RU-KAM', name: 'Kamchatka Krai' },
    { code: 'RU-KB', name: 'Kabardino-Balkaria' }, { code: 'RU-KC', name: 'Karachay-Cherkessia' },
    { code: 'RU-KDA', name: 'Krasnodar Krai' }, { code: 'RU-KEM', name: 'Kemerovo Oblast' },
    { code: 'RU-KGD', name: 'Kaliningrad Oblast' }, { code: 'RU-KGN', name: 'Kurgan Oblast' },
    { code: 'RU-KHA', name: 'Khabarovsk Krai' }, { code: 'RU-KHM', name: 'Khanty-Mansi' },
    { code: 'RU-KIR', name: 'Kirov Oblast' }, { code: 'RU-KK', name: 'Khakassia' },
    { code: 'RU-KL', name: 'Kalmykia' }, { code: 'RU-KLU', name: 'Kaluga Oblast' },
    { code: 'RU-KO', name: 'Komi' }, { code: 'RU-KOS', name: 'Kostroma Oblast' },
    { code: 'RU-KR', name: 'Karelia' }, { code: 'RU-KRS', name: 'Kursk Oblast' },
    { code: 'RU-KYA', name: 'Krasnoyarsk Krai' }, { code: 'RU-LEN', name: 'Leningrad Oblast' },
    { code: 'RU-LIP', name: 'Lipetsk Oblast' }, { code: 'RU-MAG', name: 'Magadan Oblast' },
    { code: 'RU-ME', name: 'Mari El' }, { code: 'RU-MO', name: 'Mordovia' },
    { code: 'RU-MOS', name: 'Moscow Oblast' }, { code: 'RU-MUR', name: 'Murmansk Oblast' },
    { code: 'RU-NEN', name: 'Nenets' }, { code: 'RU-NGR', name: 'Novgorod Oblast' },
    { code: 'RU-NIZ', name: 'Nizhny Novgorod Oblast' }, { code: 'RU-NVS', name: 'Novosibirsk Oblast' },
    { code: 'RU-OMS', name: 'Omsk Oblast' }, { code: 'RU-ORE', name: 'Orenburg Oblast' },
    { code: 'RU-ORL', name: 'Oryol Oblast' }, { code: 'RU-PER', name: 'Perm Krai' },
    { code: 'RU-PNZ', name: 'Penza Oblast' }, { code: 'RU-PRI', name: 'Primorsky Krai' },
    { code: 'RU-PSK', name: 'Pskov Oblast' }, { code: 'RU-ROS', name: 'Rostov Oblast' },
    { code: 'RU-RYA', name: 'Ryazan Oblast' }, { code: 'RU-SA', name: 'Sakha (Yakutia)' },
    { code: 'RU-SAK', name: 'Sakhalin Oblast' }, { code: 'RU-SAM', name: 'Samara Oblast' },
    { code: 'RU-SAR', name: 'Saratov Oblast' }, { code: 'RU-SE', name: 'North Ossetia' },
    { code: 'RU-SMO', name: 'Smolensk Oblast' }, { code: 'RU-STA', name: 'Stavropol Krai' },
    { code: 'RU-SVE', name: 'Sverdlovsk Oblast' }, { code: 'RU-TA', name: 'Tatarstan' },
    { code: 'RU-TAM', name: 'Tambov Oblast' }, { code: 'RU-TOM', name: 'Tomsk Oblast' },
    { code: 'RU-TUL', name: 'Tula Oblast' }, { code: 'RU-TVE', name: 'Tver Oblast' },
    { code: 'RU-TY', name: 'Tuva' }, { code: 'RU-TYU', name: 'Tyumen Oblast' },
    { code: 'RU-UD', name: 'Udmurtia' }, { code: 'RU-ULY', name: 'Ulyanovsk Oblast' },
    { code: 'RU-VGG', name: 'Volgograd Oblast' }, { code: 'RU-VLA', name: 'Vladimir Oblast' },
    { code: 'RU-VLG', name: 'Vologda Oblast' }, { code: 'RU-VOR', name: 'Voronezh Oblast' },
    { code: 'RU-YAN', name: 'Yamalo-Nenets' }, { code: 'RU-YAR', name: 'Yaroslavl Oblast' },
    { code: 'RU-YEV', name: 'Jewish Autonomous Oblast' }, { code: 'RU-ZAB', name: 'Zabaykalsky Krai' }
  ]},
  { code: 'UA', name: 'Ukraine' },
  { code: 'BY', name: 'Belarus' }, { code: 'KZ', name: 'Kazakhstan' },
  { code: 'UZ', name: 'Uzbekistan' }, { code: 'KG', name: 'Kyrgyzstan' },
  { code: 'TJ', name: 'Tajikistan' }, { code: 'TM', name: 'Turkmenistan' },
  { code: 'AM', name: 'Armenia' }, { code: 'AZ', name: 'Azerbaijan' },
  { code: 'GE', name: 'Georgia' },
  
  // More Asian countries
  { code: 'BD', name: 'Bangladesh' }, { code: 'PK', name: 'Pakistan' },
  { code: 'LK', name: 'Sri Lanka' }, { code: 'MM', name: 'Myanmar' },
  { code: 'KH', name: 'Cambodia' }, { code: 'LA', name: 'Laos' },
  { code: 'MN', name: 'Mongolia' }, { code: 'NP', name: 'Nepal' },
  { code: 'BT', name: 'Bhutan' }, { code: 'MV', name: 'Maldives' },
  { code: 'BN', name: 'Brunei' }, { code: 'TL', name: 'East Timor' },
  { code: 'MO', name: 'Macau' }, { code: 'KP', name: 'North Korea' },
  
  // Middle East (additional)
  { code: 'AF', name: 'Afghanistan' }, { code: 'IQ', name: 'Iraq' },
  { code: 'SY', name: 'Syria' }, { code: 'KW', name: 'Kuwait' },
  { code: 'BH', name: 'Bahrain' }, { code: 'QA', name: 'Qatar' },
  { code: 'OM', name: 'Oman' }, { code: 'YE', name: 'Yemen' },
  { code: 'PS', name: 'Palestine' },
  
  // South America (additional)
  { code: 'GY', name: 'Guyana' }, { code: 'SR', name: 'Suriname' },
  { code: 'PY', name: 'Paraguay' }, { code: 'EC', name: 'Ecuador' },
  { code: 'BO', name: 'Bolivia' },
  
  // Central America
  { code: 'GT', name: 'Guatemala' }, { code: 'HN', name: 'Honduras' },
  { code: 'NI', name: 'Nicaragua' }, { code: 'CR', name: 'Costa Rica' },
  { code: 'PA', name: 'Panama' }, { code: 'SV', name: 'El Salvador' },
  { code: 'BZ', name: 'Belize' },
  
  // Caribbean (expanded)
  { code: 'JM', name: 'Jamaica' }, { code: 'BB', name: 'Barbados' },
  { code: 'TT', name: 'Trinidad and Tobago' }, { code: 'BS', name: 'Bahamas' },
  { code: 'CU', name: 'Cuba' }, { code: 'DO', name: 'Dominican Republic' },
  { code: 'HT', name: 'Haiti' }, { code: 'PR', name: 'Puerto Rico' },
  { code: 'AG', name: 'Antigua and Barbuda' }, { code: 'DM', name: 'Dominica' },
  { code: 'GD', name: 'Grenada' }, { code: 'KN', name: 'Saint Kitts and Nevis' },
  { code: 'LC', name: 'Saint Lucia' }, { code: 'VC', name: 'Saint Vincent and the Grenadines' },
  { code: 'KY', name: 'Cayman Islands' }, { code: 'BM', name: 'Bermuda' },
  { code: 'TC', name: 'Turks and Caicos' }, { code: 'VG', name: 'British Virgin Islands' },
  { code: 'VI', name: 'US Virgin Islands' }, { code: 'AW', name: 'Aruba' },
  { code: 'CW', name: 'Curacao' }, { code: 'SX', name: 'Sint Maarten' },
  
  // Pacific Islands (expanded)
  { code: 'FJ', name: 'Fiji' }, { code: 'TO', name: 'Tonga' },
  { code: 'WS', name: 'Samoa' }, { code: 'VU', name: 'Vanuatu' },
  { code: 'PG', name: 'Papua New Guinea' }, { code: 'SB', name: 'Solomon Islands' },
  { code: 'NC', name: 'New Caledonia' }, { code: 'PF', name: 'French Polynesia' },
  { code: 'GU', name: 'Guam' }, { code: 'AS', name: 'American Samoa' },
  { code: 'MP', name: 'Northern Mariana Islands' }, { code: 'FM', name: 'Micronesia' },
  { code: 'MH', name: 'Marshall Islands' }, { code: 'PW', name: 'Palau' },
  { code: 'KI', name: 'Kiribati' }, { code: 'TV', name: 'Tuvalu' },
  { code: 'NR', name: 'Nauru' }, { code: 'CK', name: 'Cook Islands' },
  { code: 'NU', name: 'Niue' },
  
  // Overseas territories
  { code: 'GL', name: 'Greenland' }, { code: 'RE', name: 'Reunion' },
  { code: 'YT', name: 'Mayotte' }, { code: 'GP', name: 'Guadeloupe' },
  { code: 'MQ', name: 'Martinique' }, { code: 'GF', name: 'French Guiana' },
  { code: 'PM', name: 'Saint Pierre and Miquelon' }, { code: 'BL', name: 'Saint Barthelemy' },
  { code: 'MF', name: 'Saint Martin' }
];

// Holiday type classification
export const HOLIDAY_TYPES = {
  NATIONAL: 'national',
  BANK: 'bank',
  RELIGIOUS: 'religious',
  REGIONAL: 'regional',
  STOCK_MARKET: 'stock_market',
  OBSERVANCE: 'observance',
  CULTURAL: 'cultural',
  AWARENESS: 'awareness',
  MEMORIAL: 'memorial',
  PROFESSIONAL: 'professional',
  ENVIRONMENTAL: 'environmental',
  SPORTS: 'sports',
} as const;

// Importance levels
export const IMPORTANCE_LEVELS = {
  HIGH: 'high',
  MEDIUM: 'medium',
  LOW: 'low'
} as const;

export class HolidayDataFetcher {
  private readonly baseUrls = {
    nager: 'https://date.nager.at/api/v3',
    abstractApi: 'https://holidays.abstractapi.com/v1',
    apiNinjas: 'https://api.api-ninjas.com/v1/holidays'
  };

  // Fetch holidays from Nager.Date API (free, reliable)
  async fetchFromNager(countryCode: string, year: number): Promise<RawHolidayData[]> {
    try {
      const response = await fetch(`${this.baseUrls.nager}/PublicHolidays/${year}/${countryCode}`);
      if (!response.ok) return [];
      
      const data = await response.json();
      return data.map((holiday: any) => ({
        date: holiday.date,
        name: holiday.name,
        country: countryCode,
        region: holiday.counties?.[0] || undefined,
        type: this.classifyHolidayType(holiday.name, holiday.type),
        importance: this.determineImportance(holiday.name, holiday.type),
        description: holiday.localName !== holiday.name ? holiday.localName : undefined,
        isMovable: this.isMovableHoliday(holiday.name),
        source: 'nager'
      }));
    } catch (error) {
      console.error(`Error fetching from Nager for ${countryCode} ${year}:`, error);
      return [];
    }
  }

  // Fetch holidays from API Ninjas (good coverage, clean data)
  async fetchFromApiNinjas(countryCode: string, year: number, apiKey?: string): Promise<RawHolidayData[]> {
    if (!apiKey) return [];
    
    try {
      const response = await fetch(
        `${this.baseUrls.apiNinjas}?country=${countryCode}&year=${year}`,
        {
          headers: {
            'X-Api-Key': apiKey
          }
        }
      );
      
      if (!response.ok) return [];
      
      const data = await response.json();
      return data.map((holiday: any) => ({
        date: holiday.date,
        name: holiday.name,
        country: countryCode,
        type: this.classifyHolidayType(holiday.name, holiday.type),
        importance: this.determineImportance(holiday.name, holiday.type),
        isMovable: this.isMovableHoliday(holiday.name),
        source: 'api-ninjas'
      }));
    } catch (error) {
      console.error(`Error fetching from API Ninjas for ${countryCode} ${year}:`, error);
      return [];
    }
  }

  // Classify holiday type based on name and existing type
  private classifyHolidayType(name: string, existingType?: string): string {
    const nameLower = name.toLowerCase();
    
    // Religious holidays
    if (nameLower.includes('christmas') || nameLower.includes('easter') || 
        nameLower.includes('eid') || nameLower.includes('ramadan') ||
        nameLower.includes('diwali') || nameLower.includes('hanukkah') ||
        nameLower.includes('good friday') || nameLower.includes('epiphany')) {
      return HOLIDAY_TYPES.RELIGIOUS;
    }
    
    // Bank holidays
    if (nameLower.includes('bank holiday') || nameLower.includes('boxing day')) {
      return HOLIDAY_TYPES.BANK;
    }
    
    // Stock market closures
    if (nameLower.includes('stock') || nameLower.includes('market') ||
        nameLower.includes('trading')) {
      return HOLIDAY_TYPES.STOCK_MARKET;
    }
    
    // National holidays
    if (nameLower.includes('independence') || nameLower.includes('national') ||
        nameLower.includes('republic') || nameLower.includes('unity') ||
        nameLower.includes('constitution') || nameLower.includes('liberation')) {
      return HOLIDAY_TYPES.NATIONAL;
    }
    
    // Regional/observance holidays
    if (nameLower.includes('day') && !nameLower.includes('independence')) {
      return HOLIDAY_TYPES.OBSERVANCE;
    }
    
    return existingType || HOLIDAY_TYPES.NATIONAL;
  }

  // Determine importance level
  private determineImportance(name: string, type?: string): string {
    const nameLower = name.toLowerCase();
    
    // High importance holidays
    const highImportanceKeywords = [
      'new year', 'christmas', 'independence', 'national day',
      'republic day', 'constitution', 'liberation', 'unity day'
    ];
    
    if (highImportanceKeywords.some(keyword => nameLower.includes(keyword))) {
      return IMPORTANCE_LEVELS.HIGH;
    }
    
    // Religious holidays are generally medium to high importance
    if (type === HOLIDAY_TYPES.RELIGIOUS) {
      return IMPORTANCE_LEVELS.MEDIUM;
    }
    
    // Bank holidays are typically medium importance
    if (type === HOLIDAY_TYPES.BANK) {
      return IMPORTANCE_LEVELS.MEDIUM;
    }
    
    return IMPORTANCE_LEVELS.MEDIUM;
  }

  // Check if holiday is movable (date changes yearly)
  private isMovableHoliday(name: string): boolean {
    const nameLower = name.toLowerCase();
    const movableKeywords = [
      'easter', 'good friday', 'easter monday', 'ascension', 'pentecost',
      'thanksgiving', 'mother\'s day', 'father\'s day', 'memorial day',
      'labor day', 'columbus day', 'martin luther king', 'presidents day',
      'eid', 'ramadan', 'chinese new year', 'mid-autumn', 'dragon boat'
    ];
    
    return movableKeywords.some(keyword => nameLower.includes(keyword));
  }

  // Fetch comprehensive holiday data for a country across multiple years
  async fetchCountryHolidays(countryCode: string, years: number[], apiKeys?: { apiNinjas?: string }): Promise<RawHolidayData[]> {
    const allHolidays: RawHolidayData[] = [];
    
    for (const year of years) {
      // Try multiple sources and combine results
      const nagerHolidays = await this.fetchFromNager(countryCode, year);
      const apiNinjasHolidays = await this.fetchFromApiNinjas(countryCode, year, apiKeys?.apiNinjas);
      
      // Combine and deduplicate
      const yearHolidays = this.deduplicateHolidays([...nagerHolidays, ...apiNinjasHolidays]);
      allHolidays.push(...yearHolidays);
    }
    
    return allHolidays;
  }

  // Remove duplicate holidays from multiple sources
  private deduplicateHolidays(holidays: RawHolidayData[]): RawHolidayData[] {
    const uniqueHolidays = new Map<string, RawHolidayData>();
    
    holidays.forEach(holiday => {
      const key = `${holiday.date}-${holiday.country}-${holiday.name.toLowerCase()}`;
      if (!uniqueHolidays.has(key) || holiday.source === 'api-ninjas') {
        // Prefer API Ninjas data if available, otherwise keep first occurrence
        uniqueHolidays.set(key, holiday);
      }
    });
    
    return Array.from(uniqueHolidays.values());
  }

  // Get all supported countries
  getCountries(): Country[] {
    return COUNTRIES;
  }
}