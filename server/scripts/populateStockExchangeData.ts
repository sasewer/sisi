import { storage } from "../storage";
import type { InsertStockExchangeHoliday } from "@shared/schema";

// Stock Exchange Holiday Data
// Total exchanges supported: 15
// Exchanges: NYSE, NASDAQ, LSE, TSE, HKEX, EURONEXT, ASX, TSX, SSE, NSE, BSE, JSE, Deutsche Börse, SIX Swiss Exchange, B3

const stockExchangeData: InsertStockExchangeHoliday[] = [
  // NYSE (New York Stock Exchange) - 2024
  {
    exchange: "NYSE",
    date: "2024-01-01",
    name: "New Year's Day",
    country: "US",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "16:00", timezone: "America/New_York" },
    marketType: "stock",
    description: "New York Stock Exchange - Primary U.S. stock exchange"
  },
  {
    exchange: "NYSE",
    date: "2024-01-15",
    name: "Martin Luther King Jr. Day",
    country: "US",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "16:00", timezone: "America/New_York" },
    marketType: "stock"
  },
  {
    exchange: "NYSE",
    date: "2024-02-19",
    name: "Presidents' Day",
    country: "US",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "16:00", timezone: "America/New_York" },
    marketType: "stock"
  },
  {
    exchange: "NYSE",
    date: "2024-03-29",
    name: "Good Friday",
    country: "US",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "16:00", timezone: "America/New_York" },
    marketType: "stock"
  },
  {
    exchange: "NYSE",
    date: "2024-05-27",
    name: "Memorial Day",
    country: "US",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "16:00", timezone: "America/New_York" },
    marketType: "stock"
  },
  {
    exchange: "NYSE",
    date: "2024-06-19",
    name: "Juneteenth",
    country: "US",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "16:00", timezone: "America/New_York" },
    marketType: "stock"
  },
  {
    exchange: "NYSE",
    date: "2024-07-04",
    name: "Independence Day",
    country: "US",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "16:00", timezone: "America/New_York" },
    marketType: "stock"
  },
  {
    exchange: "NYSE",
    date: "2024-09-02",
    name: "Labor Day",
    country: "US",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "16:00", timezone: "America/New_York" },
    marketType: "stock"
  },
  {
    exchange: "NYSE",
    date: "2024-11-28",
    name: "Thanksgiving Day",
    country: "US",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "16:00", timezone: "America/New_York" },
    marketType: "stock"
  },
  {
    exchange: "NYSE",
    date: "2024-12-25",
    name: "Christmas Day",
    country: "US",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "16:00", timezone: "America/New_York" },
    marketType: "stock"
  },

  // NYSE - 2025
  {
    exchange: "NYSE",
    date: "2025-01-01",
    name: "New Year's Day",
    country: "US",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "16:00", timezone: "America/New_York" },
    marketType: "stock"
  },
  {
    exchange: "NYSE",
    date: "2025-01-20",
    name: "Martin Luther King Jr. Day",
    country: "US",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "16:00", timezone: "America/New_York" },
    marketType: "stock"
  },
  {
    exchange: "NYSE",
    date: "2025-02-17",
    name: "Presidents' Day",
    country: "US",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "16:00", timezone: "America/New_York" },
    marketType: "stock"
  },
  {
    exchange: "NYSE",
    date: "2025-04-18",
    name: "Good Friday",
    country: "US",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "16:00", timezone: "America/New_York" },
    marketType: "stock"
  },
  {
    exchange: "NYSE",
    date: "2025-05-26",
    name: "Memorial Day",
    country: "US",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "16:00", timezone: "America/New_York" },
    marketType: "stock"
  },
  {
    exchange: "NYSE",
    date: "2025-06-19",
    name: "Juneteenth",
    country: "US",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "16:00", timezone: "America/New_York" },
    marketType: "stock"
  },
  {
    exchange: "NYSE",
    date: "2025-07-04",
    name: "Independence Day",
    country: "US",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "16:00", timezone: "America/New_York" },
    marketType: "stock"
  },
  {
    exchange: "NYSE",
    date: "2025-09-01",
    name: "Labor Day",
    country: "US",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "16:00", timezone: "America/New_York" },
    marketType: "stock"
  },
  {
    exchange: "NYSE",
    date: "2025-11-27",
    name: "Thanksgiving Day",
    country: "US",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "16:00", timezone: "America/New_York" },
    marketType: "stock"
  },
  {
    exchange: "NYSE",
    date: "2025-12-25",
    name: "Christmas Day",
    country: "US",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "16:00", timezone: "America/New_York" },
    marketType: "stock"
  },

  // NASDAQ - 2024 (same holidays as NYSE)
  {
    exchange: "NASDAQ",
    date: "2024-01-01",
    name: "New Year's Day",
    country: "US",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "16:00", timezone: "America/New_York" },
    marketType: "stock",
    description: "NASDAQ Stock Market - Technology-focused U.S. stock exchange"
  },
  {
    exchange: "NASDAQ",
    date: "2024-01-15",
    name: "Martin Luther King Jr. Day",
    country: "US",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "16:00", timezone: "America/New_York" },
    marketType: "stock"
  },
  {
    exchange: "NASDAQ",
    date: "2024-02-19",
    name: "Presidents' Day",
    country: "US",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "16:00", timezone: "America/New_York" },
    marketType: "stock"
  },
  {
    exchange: "NASDAQ",
    date: "2024-03-29",
    name: "Good Friday",
    country: "US",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "16:00", timezone: "America/New_York" },
    marketType: "stock"
  },
  {
    exchange: "NASDAQ",
    date: "2024-05-27",
    name: "Memorial Day",
    country: "US",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "16:00", timezone: "America/New_York" },
    marketType: "stock"
  },
  {
    exchange: "NASDAQ",
    date: "2024-06-19",
    name: "Juneteenth",
    country: "US",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "16:00", timezone: "America/New_York" },
    marketType: "stock"
  },
  {
    exchange: "NASDAQ",
    date: "2024-07-04",
    name: "Independence Day",
    country: "US",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "16:00", timezone: "America/New_York" },
    marketType: "stock"
  },
  {
    exchange: "NASDAQ",
    date: "2024-09-02",
    name: "Labor Day",
    country: "US",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "16:00", timezone: "America/New_York" },
    marketType: "stock"
  },
  {
    exchange: "NASDAQ",
    date: "2024-11-28",
    name: "Thanksgiving Day",
    country: "US",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "16:00", timezone: "America/New_York" },
    marketType: "stock"
  },
  {
    exchange: "NASDAQ",
    date: "2024-12-25",
    name: "Christmas Day",
    country: "US",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "16:00", timezone: "America/New_York" },
    marketType: "stock"
  },

  // NASDAQ - 2025
  {
    exchange: "NASDAQ",
    date: "2025-01-01",
    name: "New Year's Day",
    country: "US",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "16:00", timezone: "America/New_York" },
    marketType: "stock"
  },
  {
    exchange: "NASDAQ",
    date: "2025-01-20",
    name: "Martin Luther King Jr. Day",
    country: "US",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "16:00", timezone: "America/New_York" },
    marketType: "stock"
  },
  {
    exchange: "NASDAQ",
    date: "2025-02-17",
    name: "Presidents' Day",
    country: "US",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "16:00", timezone: "America/New_York" },
    marketType: "stock"
  },
  {
    exchange: "NASDAQ",
    date: "2025-04-18",
    name: "Good Friday",
    country: "US",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "16:00", timezone: "America/New_York" },
    marketType: "stock"
  },
  {
    exchange: "NASDAQ",
    date: "2025-05-26",
    name: "Memorial Day",
    country: "US",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "16:00", timezone: "America/New_York" },
    marketType: "stock"
  },
  {
    exchange: "NASDAQ",
    date: "2025-06-19",
    name: "Juneteenth",
    country: "US",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "16:00", timezone: "America/New_York" },
    marketType: "stock"
  },
  {
    exchange: "NASDAQ",
    date: "2025-07-04",
    name: "Independence Day",
    country: "US",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "16:00", timezone: "America/New_York" },
    marketType: "stock"
  },
  {
    exchange: "NASDAQ",
    date: "2025-09-01",
    name: "Labor Day",
    country: "US",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "16:00", timezone: "America/New_York" },
    marketType: "stock"
  },
  {
    exchange: "NASDAQ",
    date: "2025-11-27",
    name: "Thanksgiving Day",
    country: "US",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "16:00", timezone: "America/New_York" },
    marketType: "stock"
  },
  {
    exchange: "NASDAQ",
    date: "2025-12-25",
    name: "Christmas Day",
    country: "US",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "16:00", timezone: "America/New_York" },
    marketType: "stock"
  },

  // LSE (London Stock Exchange) - 2024
  {
    exchange: "LSE",
    date: "2024-01-01",
    name: "New Year's Day",
    country: "GB",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "08:00", end: "16:30", timezone: "Europe/London" },
    marketType: "stock",
    description: "London Stock Exchange - Primary UK stock exchange"
  },
  {
    exchange: "LSE",
    date: "2024-03-29",
    name: "Good Friday",
    country: "GB",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "08:00", end: "16:30", timezone: "Europe/London" },
    marketType: "stock"
  },
  {
    exchange: "LSE",
    date: "2024-04-01",
    name: "Easter Monday",
    country: "GB",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "08:00", end: "16:30", timezone: "Europe/London" },
    marketType: "stock"
  },
  {
    exchange: "LSE",
    date: "2024-05-06",
    name: "Early May Bank Holiday",
    country: "GB",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "08:00", end: "16:30", timezone: "Europe/London" },
    marketType: "stock"
  },
  {
    exchange: "LSE",
    date: "2024-05-27",
    name: "Spring Bank Holiday",
    country: "GB",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "08:00", end: "16:30", timezone: "Europe/London" },
    marketType: "stock"
  },
  {
    exchange: "LSE",
    date: "2024-08-26",
    name: "Summer Bank Holiday",
    country: "GB",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "08:00", end: "16:30", timezone: "Europe/London" },
    marketType: "stock"
  },
  {
    exchange: "LSE",
    date: "2024-12-25",
    name: "Christmas Day",
    country: "GB",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "08:00", end: "16:30", timezone: "Europe/London" },
    marketType: "stock"
  },
  {
    exchange: "LSE",
    date: "2024-12-26",
    name: "Boxing Day",
    country: "GB",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "08:00", end: "16:30", timezone: "Europe/London" },
    marketType: "stock"
  },

  // LSE - 2025
  {
    exchange: "LSE",
    date: "2025-01-01",
    name: "New Year's Day",
    country: "GB",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "08:00", end: "16:30", timezone: "Europe/London" },
    marketType: "stock"
  },
  {
    exchange: "LSE",
    date: "2025-04-18",
    name: "Good Friday",
    country: "GB",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "08:00", end: "16:30", timezone: "Europe/London" },
    marketType: "stock"
  },
  {
    exchange: "LSE",
    date: "2025-04-21",
    name: "Easter Monday",
    country: "GB",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "08:00", end: "16:30", timezone: "Europe/London" },
    marketType: "stock"
  },
  {
    exchange: "LSE",
    date: "2025-05-05",
    name: "Early May Bank Holiday",
    country: "GB",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "08:00", end: "16:30", timezone: "Europe/London" },
    marketType: "stock"
  },
  {
    exchange: "LSE",
    date: "2025-05-26",
    name: "Spring Bank Holiday",
    country: "GB",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "08:00", end: "16:30", timezone: "Europe/London" },
    marketType: "stock"
  },
  {
    exchange: "LSE",
    date: "2025-08-25",
    name: "Summer Bank Holiday",
    country: "GB",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "08:00", end: "16:30", timezone: "Europe/London" },
    marketType: "stock"
  },
  {
    exchange: "LSE",
    date: "2025-12-25",
    name: "Christmas Day",
    country: "GB",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "08:00", end: "16:30", timezone: "Europe/London" },
    marketType: "stock"
  },
  {
    exchange: "LSE",
    date: "2025-12-26",
    name: "Boxing Day",
    country: "GB",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "08:00", end: "16:30", timezone: "Europe/London" },
    marketType: "stock"
  },

  // TSE (Tokyo Stock Exchange) - 2024
  {
    exchange: "TSE",
    date: "2024-01-01",
    name: "New Year's Day",
    country: "JP",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:00", end: "15:00", timezone: "Asia/Tokyo" },
    marketType: "stock",
    description: "Tokyo Stock Exchange - Primary Japanese stock exchange"
  },
  {
    exchange: "TSE",
    date: "2024-01-02",
    name: "Bank Holiday",
    country: "JP",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:00", end: "15:00", timezone: "Asia/Tokyo" },
    marketType: "stock"
  },
  {
    exchange: "TSE",
    date: "2024-01-03",
    name: "Bank Holiday",
    country: "JP",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:00", end: "15:00", timezone: "Asia/Tokyo" },
    marketType: "stock"
  },
  {
    exchange: "TSE",
    date: "2024-01-08",
    name: "Coming of Age Day",
    country: "JP",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:00", end: "15:00", timezone: "Asia/Tokyo" },
    marketType: "stock"
  },
  {
    exchange: "TSE",
    date: "2024-02-12",
    name: "National Foundation Day (Observed)",
    country: "JP",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:00", end: "15:00", timezone: "Asia/Tokyo" },
    marketType: "stock"
  },
  {
    exchange: "TSE",
    date: "2024-02-23",
    name: "Emperor's Birthday",
    country: "JP",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:00", end: "15:00", timezone: "Asia/Tokyo" },
    marketType: "stock"
  },
  {
    exchange: "TSE",
    date: "2024-03-20",
    name: "Vernal Equinox Day",
    country: "JP",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:00", end: "15:00", timezone: "Asia/Tokyo" },
    marketType: "stock"
  },
  {
    exchange: "TSE",
    date: "2024-04-29",
    name: "Showa Day",
    country: "JP",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:00", end: "15:00", timezone: "Asia/Tokyo" },
    marketType: "stock"
  },
  {
    exchange: "TSE",
    date: "2024-05-03",
    name: "Constitution Memorial Day",
    country: "JP",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:00", end: "15:00", timezone: "Asia/Tokyo" },
    marketType: "stock"
  },
  {
    exchange: "TSE",
    date: "2024-05-06",
    name: "Children's Day (Observed)",
    country: "JP",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:00", end: "15:00", timezone: "Asia/Tokyo" },
    marketType: "stock"
  },
  {
    exchange: "TSE",
    date: "2024-07-15",
    name: "Marine Day",
    country: "JP",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:00", end: "15:00", timezone: "Asia/Tokyo" },
    marketType: "stock"
  },
  {
    exchange: "TSE",
    date: "2024-08-12",
    name: "Mountain Day (Observed)",
    country: "JP",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:00", end: "15:00", timezone: "Asia/Tokyo" },
    marketType: "stock"
  },
  {
    exchange: "TSE",
    date: "2024-09-16",
    name: "Respect for the Aged Day",
    country: "JP",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:00", end: "15:00", timezone: "Asia/Tokyo" },
    marketType: "stock"
  },
  {
    exchange: "TSE",
    date: "2024-09-23",
    name: "Autumnal Equinox Day (Observed)",
    country: "JP",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:00", end: "15:00", timezone: "Asia/Tokyo" },
    marketType: "stock"
  },
  {
    exchange: "TSE",
    date: "2024-10-14",
    name: "Sports Day",
    country: "JP",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:00", end: "15:00", timezone: "Asia/Tokyo" },
    marketType: "stock"
  },
  {
    exchange: "TSE",
    date: "2024-11-04",
    name: "Culture Day (Observed)",
    country: "JP",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:00", end: "15:00", timezone: "Asia/Tokyo" },
    marketType: "stock"
  },
  {
    exchange: "TSE",
    date: "2024-12-31",
    name: "New Year's Eve",
    country: "JP",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:00", end: "15:00", timezone: "Asia/Tokyo" },
    marketType: "stock"
  },

  // TSE - 2025
  {
    exchange: "TSE",
    date: "2025-01-01",
    name: "New Year's Day",
    country: "JP",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:00", end: "15:00", timezone: "Asia/Tokyo" },
    marketType: "stock"
  },
  {
    exchange: "TSE",
    date: "2025-01-02",
    name: "Bank Holiday",
    country: "JP",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:00", end: "15:00", timezone: "Asia/Tokyo" },
    marketType: "stock"
  },
  {
    exchange: "TSE",
    date: "2025-01-03",
    name: "Bank Holiday",
    country: "JP",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:00", end: "15:00", timezone: "Asia/Tokyo" },
    marketType: "stock"
  },
  {
    exchange: "TSE",
    date: "2025-01-13",
    name: "Coming of Age Day",
    country: "JP",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:00", end: "15:00", timezone: "Asia/Tokyo" },
    marketType: "stock"
  },
  {
    exchange: "TSE",
    date: "2025-02-11",
    name: "National Foundation Day",
    country: "JP",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:00", end: "15:00", timezone: "Asia/Tokyo" },
    marketType: "stock"
  },
  {
    exchange: "TSE",
    date: "2025-02-24",
    name: "Emperor's Birthday (Observed)",
    country: "JP",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:00", end: "15:00", timezone: "Asia/Tokyo" },
    marketType: "stock"
  },
  {
    exchange: "TSE",
    date: "2025-03-20",
    name: "Vernal Equinox Day",
    country: "JP",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:00", end: "15:00", timezone: "Asia/Tokyo" },
    marketType: "stock"
  },
  {
    exchange: "TSE",
    date: "2025-04-29",
    name: "Showa Day",
    country: "JP",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:00", end: "15:00", timezone: "Asia/Tokyo" },
    marketType: "stock"
  },
  {
    exchange: "TSE",
    date: "2025-05-05",
    name: "Children's Day",
    country: "JP",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:00", end: "15:00", timezone: "Asia/Tokyo" },
    marketType: "stock"
  },
  {
    exchange: "TSE",
    date: "2025-05-06",
    name: "Constitution Memorial Day (Observed)",
    country: "JP",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:00", end: "15:00", timezone: "Asia/Tokyo" },
    marketType: "stock"
  },
  {
    exchange: "TSE",
    date: "2025-07-21",
    name: "Marine Day",
    country: "JP",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:00", end: "15:00", timezone: "Asia/Tokyo" },
    marketType: "stock"
  },
  {
    exchange: "TSE",
    date: "2025-08-11",
    name: "Mountain Day",
    country: "JP",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:00", end: "15:00", timezone: "Asia/Tokyo" },
    marketType: "stock"
  },
  {
    exchange: "TSE",
    date: "2025-09-15",
    name: "Respect for the Aged Day",
    country: "JP",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:00", end: "15:00", timezone: "Asia/Tokyo" },
    marketType: "stock"
  },
  {
    exchange: "TSE",
    date: "2025-09-23",
    name: "Autumnal Equinox Day",
    country: "JP",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:00", end: "15:00", timezone: "Asia/Tokyo" },
    marketType: "stock"
  },
  {
    exchange: "TSE",
    date: "2025-10-13",
    name: "Sports Day",
    country: "JP",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:00", end: "15:00", timezone: "Asia/Tokyo" },
    marketType: "stock"
  },
  {
    exchange: "TSE",
    date: "2025-11-03",
    name: "Culture Day",
    country: "JP",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:00", end: "15:00", timezone: "Asia/Tokyo" },
    marketType: "stock"
  },
  {
    exchange: "TSE",
    date: "2025-11-24",
    name: "Labor Thanksgiving Day (Observed)",
    country: "JP",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:00", end: "15:00", timezone: "Asia/Tokyo" },
    marketType: "stock"
  },
  {
    exchange: "TSE",
    date: "2025-12-31",
    name: "New Year's Eve",
    country: "JP",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:00", end: "15:00", timezone: "Asia/Tokyo" },
    marketType: "stock"
  },

  // HKEX (Hong Kong Stock Exchange) - 2024
  {
    exchange: "HKEX",
    date: "2024-01-01",
    name: "New Year's Day",
    country: "HK",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "16:00", timezone: "Asia/Hong_Kong" },
    marketType: "stock",
    description: "Hong Kong Stock Exchange - Primary Hong Kong stock exchange"
  },
  {
    exchange: "HKEX",
    date: "2024-02-12",
    name: "Lunar New Year",
    country: "HK",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "16:00", timezone: "Asia/Hong_Kong" },
    marketType: "stock"
  },
  {
    exchange: "HKEX",
    date: "2024-02-13",
    name: "Lunar New Year",
    country: "HK",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "16:00", timezone: "Asia/Hong_Kong" },
    marketType: "stock"
  },
  {
    exchange: "HKEX",
    date: "2024-03-29",
    name: "Good Friday",
    country: "HK",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "16:00", timezone: "Asia/Hong_Kong" },
    marketType: "stock"
  },
  {
    exchange: "HKEX",
    date: "2024-04-01",
    name: "Easter Monday",
    country: "HK",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "16:00", timezone: "Asia/Hong_Kong" },
    marketType: "stock"
  },
  {
    exchange: "HKEX",
    date: "2024-04-04",
    name: "Ching Ming Festival",
    country: "HK",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "16:00", timezone: "Asia/Hong_Kong" },
    marketType: "stock"
  },
  {
    exchange: "HKEX",
    date: "2024-05-01",
    name: "Labour Day",
    country: "HK",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "16:00", timezone: "Asia/Hong_Kong" },
    marketType: "stock"
  },
  {
    exchange: "HKEX",
    date: "2024-05-15",
    name: "The Birthday of the Buddha",
    country: "HK",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "16:00", timezone: "Asia/Hong_Kong" },
    marketType: "stock"
  },
  {
    exchange: "HKEX",
    date: "2024-06-10",
    name: "Dragon Boat Festival",
    country: "HK",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "16:00", timezone: "Asia/Hong_Kong" },
    marketType: "stock"
  },
  {
    exchange: "HKEX",
    date: "2024-07-01",
    name: "Hong Kong SAR Establishment Day",
    country: "HK",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "16:00", timezone: "Asia/Hong_Kong" },
    marketType: "stock"
  },
  {
    exchange: "HKEX",
    date: "2024-09-18",
    name: "Day after Mid-Autumn Festival",
    country: "HK",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "16:00", timezone: "Asia/Hong_Kong" },
    marketType: "stock"
  },
  {
    exchange: "HKEX",
    date: "2024-10-01",
    name: "National Day",
    country: "HK",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "16:00", timezone: "Asia/Hong_Kong" },
    marketType: "stock"
  },
  {
    exchange: "HKEX",
    date: "2024-10-11",
    name: "Chung Yeung Festival",
    country: "HK",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "16:00", timezone: "Asia/Hong_Kong" },
    marketType: "stock"
  },
  {
    exchange: "HKEX",
    date: "2024-12-25",
    name: "Christmas Day",
    country: "HK",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "16:00", timezone: "Asia/Hong_Kong" },
    marketType: "stock"
  },
  {
    exchange: "HKEX",
    date: "2024-12-26",
    name: "Boxing Day",
    country: "HK",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "16:00", timezone: "Asia/Hong_Kong" },
    marketType: "stock"
  },

  // HKEX - 2025
  {
    exchange: "HKEX",
    date: "2025-01-01",
    name: "New Year's Day",
    country: "HK",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "16:00", timezone: "Asia/Hong_Kong" },
    marketType: "stock"
  },
  {
    exchange: "HKEX",
    date: "2025-01-29",
    name: "Lunar New Year",
    country: "HK",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "16:00", timezone: "Asia/Hong_Kong" },
    marketType: "stock"
  },
  {
    exchange: "HKEX",
    date: "2025-01-30",
    name: "Lunar New Year",
    country: "HK",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "16:00", timezone: "Asia/Hong_Kong" },
    marketType: "stock"
  },
  {
    exchange: "HKEX",
    date: "2025-04-04",
    name: "Ching Ming Festival",
    country: "HK",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "16:00", timezone: "Asia/Hong_Kong" },
    marketType: "stock"
  },
  {
    exchange: "HKEX",
    date: "2025-04-18",
    name: "Good Friday",
    country: "HK",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "16:00", timezone: "Asia/Hong_Kong" },
    marketType: "stock"
  },
  {
    exchange: "HKEX",
    date: "2025-04-21",
    name: "Easter Monday",
    country: "HK",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "16:00", timezone: "Asia/Hong_Kong" },
    marketType: "stock"
  },
  {
    exchange: "HKEX",
    date: "2025-05-01",
    name: "Labour Day",
    country: "HK",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "16:00", timezone: "Asia/Hong_Kong" },
    marketType: "stock"
  },
  {
    exchange: "HKEX",
    date: "2025-05-05",
    name: "The Birthday of the Buddha",
    country: "HK",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "16:00", timezone: "Asia/Hong_Kong" },
    marketType: "stock"
  },
  {
    exchange: "HKEX",
    date: "2025-05-31",
    name: "Dragon Boat Festival",
    country: "HK",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "16:00", timezone: "Asia/Hong_Kong" },
    marketType: "stock"
  },
  {
    exchange: "HKEX",
    date: "2025-07-01",
    name: "Hong Kong SAR Establishment Day",
    country: "HK",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "16:00", timezone: "Asia/Hong_Kong" },
    marketType: "stock"
  },
  {
    exchange: "HKEX",
    date: "2025-10-01",
    name: "National Day",
    country: "HK",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "16:00", timezone: "Asia/Hong_Kong" },
    marketType: "stock"
  },
  {
    exchange: "HKEX",
    date: "2025-10-07",
    name: "Day after Mid-Autumn Festival",
    country: "HK",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "16:00", timezone: "Asia/Hong_Kong" },
    marketType: "stock"
  },
  {
    exchange: "HKEX",
    date: "2025-10-29",
    name: "Chung Yeung Festival",
    country: "HK",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "16:00", timezone: "Asia/Hong_Kong" },
    marketType: "stock"
  },
  {
    exchange: "HKEX",
    date: "2025-12-25",
    name: "Christmas Day",
    country: "HK",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "16:00", timezone: "Asia/Hong_Kong" },
    marketType: "stock"
  },
  {
    exchange: "HKEX",
    date: "2025-12-26",
    name: "Boxing Day",
    country: "HK",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "16:00", timezone: "Asia/Hong_Kong" },
    marketType: "stock"
  },

  // SSE (Shanghai Stock Exchange) - 2024
  {
    exchange: "SSE",
    date: "2024-01-01",
    name: "New Year's Day",
    country: "CN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock",
    description: "Shanghai Stock Exchange - Primary Chinese stock exchange"
  },
  {
    exchange: "SSE",
    date: "2024-02-10",
    name: "Spring Festival",
    country: "CN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2024-02-11",
    name: "Spring Festival",
    country: "CN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2024-02-12",
    name: "Spring Festival",
    country: "CN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2024-02-13",
    name: "Spring Festival",
    country: "CN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2024-02-14",
    name: "Spring Festival",
    country: "CN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2024-04-04",
    name: "Tomb-Sweeping Day",
    country: "CN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2024-05-01",
    name: "Labour Day",
    country: "CN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2024-06-10",
    name: "Dragon Boat Festival",
    country: "CN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2024-09-17",
    name: "Mid-Autumn Festival",
    country: "CN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2024-10-01",
    name: "National Day",
    country: "CN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2024-10-02",
    name: "National Day",
    country: "CN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2024-10-03",
    name: "National Day",
    country: "CN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },

  // SSE - 2025
  {
    exchange: "SSE",
    date: "2025-01-01",
    name: "New Year's Day",
    country: "CN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2025-01-28",
    name: "Spring Festival",
    country: "CN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2025-01-29",
    name: "Spring Festival",
    country: "CN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2025-01-30",
    name: "Spring Festival",
    country: "CN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2025-01-31",
    name: "Spring Festival",
    country: "CN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2025-04-04",
    name: "Tomb-Sweeping Day",
    country: "CN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2025-05-01",
    name: "Labour Day",
    country: "CN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2025-05-31",
    name: "Dragon Boat Festival",
    country: "CN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2025-10-01",
    name: "National Day",
    country: "CN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2025-10-02",
    name: "National Day",
    country: "CN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2025-10-03",
    name: "National Day",
    country: "CN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2025-10-06",
    name: "Mid-Autumn Festival",
    country: "CN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },

  // EURONEXT - 2024 (Paris, Amsterdam, Brussels)
  {
    exchange: "EURONEXT",
    date: "2024-01-01",
    name: "New Year's Day",
    country: "FR",
    region: "Paris",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:00", end: "17:30", timezone: "Europe/Paris" },
    marketType: "stock",
    description: "Euronext - Pan-European stock exchange (Paris, Amsterdam, Brussels, Lisbon, Dublin)"
  },
  {
    exchange: "EURONEXT",
    date: "2024-03-29",
    name: "Good Friday",
    country: "FR",
    region: "Paris",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:00", end: "17:30", timezone: "Europe/Paris" },
    marketType: "stock"
  },
  {
    exchange: "EURONEXT",
    date: "2024-04-01",
    name: "Easter Monday",
    country: "FR",
    region: "Paris",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:00", end: "17:30", timezone: "Europe/Paris" },
    marketType: "stock"
  },
  {
    exchange: "EURONEXT",
    date: "2024-05-01",
    name: "Labour Day",
    country: "FR",
    region: "Paris",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:00", end: "17:30", timezone: "Europe/Paris" },
    marketType: "stock"
  },
  {
    exchange: "EURONEXT",
    date: "2024-12-25",
    name: "Christmas Day",
    country: "FR",
    region: "Paris",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:00", end: "17:30", timezone: "Europe/Paris" },
    marketType: "stock"
  },
  {
    exchange: "EURONEXT",
    date: "2024-12-26",
    name: "Boxing Day",
    country: "FR",
    region: "Paris",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:00", end: "17:30", timezone: "Europe/Paris" },
    marketType: "stock"
  },

  // EURONEXT - 2025
  {
    exchange: "EURONEXT",
    date: "2025-01-01",
    name: "New Year's Day",
    country: "FR",
    region: "Paris",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:00", end: "17:30", timezone: "Europe/Paris" },
    marketType: "stock"
  },
  {
    exchange: "EURONEXT",
    date: "2025-04-18",
    name: "Good Friday",
    country: "FR",
    region: "Paris",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:00", end: "17:30", timezone: "Europe/Paris" },
    marketType: "stock"
  },
  {
    exchange: "EURONEXT",
    date: "2025-04-21",
    name: "Easter Monday",
    country: "FR",
    region: "Paris",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:00", end: "17:30", timezone: "Europe/Paris" },
    marketType: "stock"
  },
  {
    exchange: "EURONEXT",
    date: "2025-05-01",
    name: "Labour Day",
    country: "FR",
    region: "Paris",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:00", end: "17:30", timezone: "Europe/Paris" },
    marketType: "stock"
  },
  {
    exchange: "EURONEXT",
    date: "2025-12-25",
    name: "Christmas Day",
    country: "FR",
    region: "Paris",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:00", end: "17:30", timezone: "Europe/Paris" },
    marketType: "stock"
  },
  {
    exchange: "EURONEXT",
    date: "2025-12-26",
    name: "Boxing Day",
    country: "FR",
    region: "Paris",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:00", end: "17:30", timezone: "Europe/Paris" },
    marketType: "stock"
  },

  // ASX (Australian Securities Exchange) - 2024
  {
    exchange: "ASX",
    date: "2024-01-01",
    name: "New Year's Day",
    country: "AU",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "10:00", end: "16:00", timezone: "Australia/Sydney" },
    marketType: "stock",
    description: "Australian Securities Exchange - Primary Australian stock exchange"
  },
  {
    exchange: "ASX",
    date: "2024-01-26",
    name: "Australia Day",
    country: "AU",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "10:00", end: "16:00", timezone: "Australia/Sydney" },
    marketType: "stock"
  },
  {
    exchange: "ASX",
    date: "2024-03-29",
    name: "Good Friday",
    country: "AU",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "10:00", end: "16:00", timezone: "Australia/Sydney" },
    marketType: "stock"
  },
  {
    exchange: "ASX",
    date: "2024-04-01",
    name: "Easter Monday",
    country: "AU",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "10:00", end: "16:00", timezone: "Australia/Sydney" },
    marketType: "stock"
  },
  {
    exchange: "ASX",
    date: "2024-04-25",
    name: "ANZAC Day",
    country: "AU",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "10:00", end: "16:00", timezone: "Australia/Sydney" },
    marketType: "stock"
  },
  {
    exchange: "ASX",
    date: "2024-06-10",
    name: "King's Birthday",
    country: "AU",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "10:00", end: "16:00", timezone: "Australia/Sydney" },
    marketType: "stock"
  },
  {
    exchange: "ASX",
    date: "2024-12-25",
    name: "Christmas Day",
    country: "AU",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "10:00", end: "16:00", timezone: "Australia/Sydney" },
    marketType: "stock"
  },
  {
    exchange: "ASX",
    date: "2024-12-26",
    name: "Boxing Day",
    country: "AU",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "10:00", end: "16:00", timezone: "Australia/Sydney" },
    marketType: "stock"
  },

  // ASX - 2025
  {
    exchange: "ASX",
    date: "2025-01-01",
    name: "New Year's Day",
    country: "AU",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "10:00", end: "16:00", timezone: "Australia/Sydney" },
    marketType: "stock"
  },
  {
    exchange: "ASX",
    date: "2025-01-27",
    name: "Australia Day",
    country: "AU",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "10:00", end: "16:00", timezone: "Australia/Sydney" },
    marketType: "stock"
  },
  {
    exchange: "ASX",
    date: "2025-04-18",
    name: "Good Friday",
    country: "AU",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "10:00", end: "16:00", timezone: "Australia/Sydney" },
    marketType: "stock"
  },
  {
    exchange: "ASX",
    date: "2025-04-21",
    name: "Easter Monday",
    country: "AU",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "10:00", end: "16:00", timezone: "Australia/Sydney" },
    marketType: "stock"
  },
  {
    exchange: "ASX",
    date: "2025-04-25",
    name: "ANZAC Day",
    country: "AU",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "10:00", end: "16:00", timezone: "Australia/Sydney" },
    marketType: "stock"
  },
  {
    exchange: "ASX",
    date: "2025-06-09",
    name: "King's Birthday",
    country: "AU",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "10:00", end: "16:00", timezone: "Australia/Sydney" },
    marketType: "stock"
  },
  {
    exchange: "ASX",
    date: "2025-12-25",
    name: "Christmas Day",
    country: "AU",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "10:00", end: "16:00", timezone: "Australia/Sydney" },
    marketType: "stock"
  },
  {
    exchange: "ASX",
    date: "2025-12-26",
    name: "Boxing Day",
    country: "AU",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "10:00", end: "16:00", timezone: "Australia/Sydney" },
    marketType: "stock"
  },

  // TSX (Toronto Stock Exchange) - 2024
  {
    exchange: "TSX",
    date: "2024-01-01",
    name: "New Year's Day",
    country: "CA",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "16:00", timezone: "America/Toronto" },
    marketType: "stock",
    description: "Toronto Stock Exchange - Primary Canadian stock exchange"
  },
  {
    exchange: "TSX",
    date: "2024-02-19",
    name: "Family Day",
    country: "CA",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "16:00", timezone: "America/Toronto" },
    marketType: "stock"
  },
  {
    exchange: "TSX",
    date: "2024-03-29",
    name: "Good Friday",
    country: "CA",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "16:00", timezone: "America/Toronto" },
    marketType: "stock"
  },
  {
    exchange: "TSX",
    date: "2024-05-20",
    name: "Victoria Day",
    country: "CA",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "16:00", timezone: "America/Toronto" },
    marketType: "stock"
  },
  {
    exchange: "TSX",
    date: "2024-07-01",
    name: "Canada Day",
    country: "CA",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "16:00", timezone: "America/Toronto" },
    marketType: "stock"
  },
  {
    exchange: "TSX",
    date: "2024-09-02",
    name: "Labour Day",
    country: "CA",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "16:00", timezone: "America/Toronto" },
    marketType: "stock"
  },
  {
    exchange: "TSX",
    date: "2024-09-30",
    name: "National Day for Truth and Reconciliation",
    country: "CA",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "16:00", timezone: "America/Toronto" },
    marketType: "stock"
  },
  {
    exchange: "TSX",
    date: "2024-10-14",
    name: "Thanksgiving Day",
    country: "CA",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "16:00", timezone: "America/Toronto" },
    marketType: "stock"
  },
  {
    exchange: "TSX",
    date: "2024-12-25",
    name: "Christmas Day",
    country: "CA",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "16:00", timezone: "America/Toronto" },
    marketType: "stock"
  },
  {
    exchange: "TSX",
    date: "2024-12-26",
    name: "Boxing Day",
    country: "CA",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "16:00", timezone: "America/Toronto" },
    marketType: "stock"
  },

  // TSX - 2025
  {
    exchange: "TSX",
    date: "2025-01-01",
    name: "New Year's Day",
    country: "CA",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "16:00", timezone: "America/Toronto" },
    marketType: "stock"
  },
  {
    exchange: "TSX",
    date: "2025-02-17",
    name: "Family Day",
    country: "CA",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "16:00", timezone: "America/Toronto" },
    marketType: "stock"
  },
  {
    exchange: "TSX",
    date: "2025-04-18",
    name: "Good Friday",
    country: "CA",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "16:00", timezone: "America/Toronto" },
    marketType: "stock"
  },
  {
    exchange: "TSX",
    date: "2025-05-19",
    name: "Victoria Day",
    country: "CA",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "16:00", timezone: "America/Toronto" },
    marketType: "stock"
  },
  {
    exchange: "TSX",
    date: "2025-07-01",
    name: "Canada Day",
    country: "CA",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "16:00", timezone: "America/Toronto" },
    marketType: "stock"
  },
  {
    exchange: "TSX",
    date: "2025-09-01",
    name: "Labour Day",
    country: "CA",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "16:00", timezone: "America/Toronto" },
    marketType: "stock"
  },
  {
    exchange: "TSX",
    date: "2025-09-30",
    name: "National Day for Truth and Reconciliation",
    country: "CA",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "16:00", timezone: "America/Toronto" },
    marketType: "stock"
  },
  {
    exchange: "TSX",
    date: "2025-10-13",
    name: "Thanksgiving Day",
    country: "CA",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "16:00", timezone: "America/Toronto" },
    marketType: "stock"
  },
  {
    exchange: "TSX",
    date: "2025-12-25",
    name: "Christmas Day",
    country: "CA",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "16:00", timezone: "America/Toronto" },
    marketType: "stock"
  },
  {
    exchange: "TSX",
    date: "2025-12-26",
    name: "Boxing Day",
    country: "CA",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "16:00", timezone: "America/Toronto" },
    marketType: "stock"
  },

  // SSE (Shanghai Stock Exchange) - 2024
  {
    exchange: "SSE",
    date: "2024-01-01",
    name: "New Year's Day",
    country: "CN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock",
    description: "Shanghai Stock Exchange - Primary Chinese stock exchange"
  },
  {
    exchange: "SSE",
    date: "2024-02-10",
    name: "Spring Festival",
    country: "CN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2024-02-11",
    name: "Spring Festival",
    country: "CN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2024-02-12",
    name: "Spring Festival",
    country: "CN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2024-02-13",
    name: "Spring Festival",
    country: "CN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2024-02-14",
    name: "Spring Festival",
    country: "CN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2024-02-15",
    name: "Spring Festival",
    country: "CN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2024-02-16",
    name: "Spring Festival",
    country: "CN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2024-02-17",
    name: "Spring Festival",
    country: "CN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2024-04-04",
    name: "Qingming Festival",
    country: "CN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2024-04-05",
    name: "Qingming Festival",
    country: "CN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2024-04-06",
    name: "Qingming Festival",
    country: "CN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2024-05-01",
    name: "Labour Day",
    country: "CN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2024-05-02",
    name: "Labour Day",
    country: "CN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2024-05-03",
    name: "Labour Day",
    country: "CN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2024-05-04",
    name: "Labour Day",
    country: "CN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2024-05-05",
    name: "Labour Day",
    country: "CN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2024-06-10",
    name: "Dragon Boat Festival",
    country: "CN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2024-09-15",
    name: "Mid-Autumn Festival",
    country: "CN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2024-09-16",
    name: "Mid-Autumn Festival",
    country: "CN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2024-09-17",
    name: "Mid-Autumn Festival",
    country: "CN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2024-10-01",
    name: "National Day",
    country: "CN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2024-10-02",
    name: "National Day",
    country: "CN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2024-10-03",
    name: "National Day",
    country: "CN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2024-10-04",
    name: "National Day",
    country: "CN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2024-10-05",
    name: "National Day",
    country: "CN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2024-10-06",
    name: "National Day",
    country: "CN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2024-10-07",
    name: "National Day",
    country: "CN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },

  // SSE - 2025
  {
    exchange: "SSE",
    date: "2025-01-01",
    name: "New Year's Day",
    country: "CN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2025-01-28",
    name: "Spring Festival",
    country: "CN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2025-01-29",
    name: "Spring Festival",
    country: "CN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2025-01-30",
    name: "Spring Festival",
    country: "CN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2025-01-31",
    name: "Spring Festival",
    country: "CN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2025-02-01",
    name: "Spring Festival",
    country: "CN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2025-02-02",
    name: "Spring Festival",
    country: "CN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2025-02-03",
    name: "Spring Festival",
    country: "CN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2025-02-04",
    name: "Spring Festival",
    country: "CN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2025-04-04",
    name: "Qingming Festival",
    country: "CN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2025-04-05",
    name: "Qingming Festival",
    country: "CN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2025-04-06",
    name: "Qingming Festival",
    country: "CN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2025-05-01",
    name: "Labour Day",
    country: "CN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2025-05-02",
    name: "Labour Day",
    country: "CN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2025-05-03",
    name: "Labour Day",
    country: "CN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2025-05-04",
    name: "Labour Day",
    country: "CN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2025-05-05",
    name: "Labour Day",
    country: "CN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2025-05-31",
    name: "Dragon Boat Festival",
    country: "CN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2025-06-01",
    name: "Dragon Boat Festival",
    country: "CN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2025-06-02",
    name: "Dragon Boat Festival",
    country: "CN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2025-10-01",
    name: "National Day",
    country: "CN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2025-10-02",
    name: "National Day",
    country: "CN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2025-10-03",
    name: "National Day",
    country: "CN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2025-10-04",
    name: "National Day",
    country: "CN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2025-10-05",
    name: "National Day",
    country: "CN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2025-10-06",
    name: "National Day",
    country: "CN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2025-10-07",
    name: "National Day",
    country: "CN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },
  {
    exchange: "SSE",
    date: "2025-10-08",
    name: "National Day",
    country: "CN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:30", end: "15:00", timezone: "Asia/Shanghai" },
    marketType: "stock"
  },

  // NSE (National Stock Exchange of India) - 2024
  {
    exchange: "NSE",
    date: "2024-01-26",
    name: "Republic Day",
    country: "IN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:15", end: "15:30", timezone: "Asia/Kolkata" },
    marketType: "stock",
    description: "National Stock Exchange of India - Primary Indian stock exchange"
  },
  {
    exchange: "NSE",
    date: "2024-03-08",
    name: "Mahashivratri",
    country: "IN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:15", end: "15:30", timezone: "Asia/Kolkata" },
    marketType: "stock"
  },
  {
    exchange: "NSE",
    date: "2024-03-25",
    name: "Holi",
    country: "IN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:15", end: "15:30", timezone: "Asia/Kolkata" },
    marketType: "stock"
  },
  {
    exchange: "NSE",
    date: "2024-03-29",
    name: "Good Friday",
    country: "IN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:15", end: "15:30", timezone: "Asia/Kolkata" },
    marketType: "stock"
  },
  {
    exchange: "NSE",
    date: "2024-04-11",
    name: "Id-Ul-Fitr",
    country: "IN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:15", end: "15:30", timezone: "Asia/Kolkata" },
    marketType: "stock"
  },
  {
    exchange: "NSE",
    date: "2024-04-17",
    name: "Shri Ram Navami",
    country: "IN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:15", end: "15:30", timezone: "Asia/Kolkata" },
    marketType: "stock"
  },
  {
    exchange: "NSE",
    date: "2024-05-01",
    name: "Maharashtra Day",
    country: "IN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:15", end: "15:30", timezone: "Asia/Kolkata" },
    marketType: "stock"
  },
  {
    exchange: "NSE",
    date: "2024-05-23",
    name: "Buddha Purnima",
    country: "IN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:15", end: "15:30", timezone: "Asia/Kolkata" },
    marketType: "stock"
  },
  {
    exchange: "NSE",
    date: "2024-06-17",
    name: "Bakri Id",
    country: "IN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:15", end: "15:30", timezone: "Asia/Kolkata" },
    marketType: "stock"
  },
  {
    exchange: "NSE",
    date: "2024-07-17",
    name: "Muharram",
    country: "IN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:15", end: "15:30", timezone: "Asia/Kolkata" },
    marketType: "stock"
  },
  {
    exchange: "NSE",
    date: "2024-08-15",
    name: "Independence Day",
    country: "IN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:15", end: "15:30", timezone: "Asia/Kolkata" },
    marketType: "stock"
  },
  {
    exchange: "NSE",
    date: "2024-08-26",
    name: "Janmashtami",
    country: "IN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:15", end: "15:30", timezone: "Asia/Kolkata" },
    marketType: "stock"
  },
  {
    exchange: "NSE",
    date: "2024-10-02",
    name: "Mahatma Gandhi Jayanti",
    country: "IN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:15", end: "15:30", timezone: "Asia/Kolkata" },
    marketType: "stock"
  },
  {
    exchange: "NSE",
    date: "2024-11-01",
    name: "Diwali Laxmi Pujan",
    country: "IN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:15", end: "15:30", timezone: "Asia/Kolkata" },
    marketType: "stock"
  },
  {
    exchange: "NSE",
    date: "2024-11-15",
    name: "Gurunanak Jayanti",
    country: "IN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:15", end: "15:30", timezone: "Asia/Kolkata" },
    marketType: "stock"
  },
  {
    exchange: "NSE",
    date: "2024-12-25",
    name: "Christmas",
    country: "IN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:15", end: "15:30", timezone: "Asia/Kolkata" },
    marketType: "stock"
  },

  // NSE - 2025
  {
    exchange: "NSE",
    date: "2025-02-26",
    name: "Mahashivratri",
    country: "IN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:15", end: "15:30", timezone: "Asia/Kolkata" },
    marketType: "stock"
  },
  {
    exchange: "NSE",
    date: "2025-03-14",
    name: "Holi",
    country: "IN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:15", end: "15:30", timezone: "Asia/Kolkata" },
    marketType: "stock"
  },
  {
    exchange: "NSE",
    date: "2025-03-31",
    name: "Id-Ul-Fitr",
    country: "IN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:15", end: "15:30", timezone: "Asia/Kolkata" },
    marketType: "stock"
  },
  {
    exchange: "NSE",
    date: "2025-04-10",
    name: "Mahavir Jayanti",
    country: "IN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:15", end: "15:30", timezone: "Asia/Kolkata" },
    marketType: "stock"
  },
  {
    exchange: "NSE",
    date: "2025-04-14",
    name: "Dr. Baba Saheb Ambedkar Jayanti",
    country: "IN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:15", end: "15:30", timezone: "Asia/Kolkata" },
    marketType: "stock"
  },
  {
    exchange: "NSE",
    date: "2025-04-18",
    name: "Good Friday",
    country: "IN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:15", end: "15:30", timezone: "Asia/Kolkata" },
    marketType: "stock"
  },
  {
    exchange: "NSE",
    date: "2025-05-01",
    name: "Maharashtra Day",
    country: "IN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:15", end: "15:30", timezone: "Asia/Kolkata" },
    marketType: "stock"
  },
  {
    exchange: "NSE",
    date: "2025-05-12",
    name: "Buddha Purnima",
    country: "IN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:15", end: "15:30", timezone: "Asia/Kolkata" },
    marketType: "stock"
  },
  {
    exchange: "NSE",
    date: "2025-08-15",
    name: "Independence Day",
    country: "IN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:15", end: "15:30", timezone: "Asia/Kolkata" },
    marketType: "stock"
  },
  {
    exchange: "NSE",
    date: "2025-08-27",
    name: "Ganesh Chaturthi",
    country: "IN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:15", end: "15:30", timezone: "Asia/Kolkata" },
    marketType: "stock"
  },
  {
    exchange: "NSE",
    date: "2025-10-02",
    name: "Mahatma Gandhi Jayanti",
    country: "IN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:15", end: "15:30", timezone: "Asia/Kolkata" },
    marketType: "stock"
  },
  {
    exchange: "NSE",
    date: "2025-10-21",
    name: "Diwali Laxmi Pujan",
    country: "IN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:15", end: "15:30", timezone: "Asia/Kolkata" },
    marketType: "stock"
  },
  {
    exchange: "NSE",
    date: "2025-11-05",
    name: "Gurupurab",
    country: "IN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:15", end: "15:30", timezone: "Asia/Kolkata" },
    marketType: "stock"
  },
  {
    exchange: "NSE",
    date: "2025-12-25",
    name: "Christmas",
    country: "IN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:15", end: "15:30", timezone: "Asia/Kolkata" },
    marketType: "stock"
  },

  // BSE (Bombay Stock Exchange) - 2024
  {
    exchange: "BSE",
    date: "2024-01-26",
    name: "Republic Day",
    country: "IN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:15", end: "15:30", timezone: "Asia/Kolkata" },
    marketType: "stock",
    description: "Bombay Stock Exchange - Oldest Asian stock exchange"
  },
  {
    exchange: "BSE",
    date: "2024-03-08",
    name: "Mahashivratri",
    country: "IN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:15", end: "15:30", timezone: "Asia/Kolkata" },
    marketType: "stock"
  },
  {
    exchange: "BSE",
    date: "2024-03-25",
    name: "Holi",
    country: "IN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:15", end: "15:30", timezone: "Asia/Kolkata" },
    marketType: "stock"
  },
  {
    exchange: "BSE",
    date: "2024-03-29",
    name: "Good Friday",
    country: "IN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:15", end: "15:30", timezone: "Asia/Kolkata" },
    marketType: "stock"
  },
  {
    exchange: "BSE",
    date: "2024-04-11",
    name: "Id-Ul-Fitr",
    country: "IN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:15", end: "15:30", timezone: "Asia/Kolkata" },
    marketType: "stock"
  },
  {
    exchange: "BSE",
    date: "2024-04-17",
    name: "Shri Ram Navami",
    country: "IN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:15", end: "15:30", timezone: "Asia/Kolkata" },
    marketType: "stock"
  },
  {
    exchange: "BSE",
    date: "2024-05-01",
    name: "Maharashtra Day",
    country: "IN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:15", end: "15:30", timezone: "Asia/Kolkata" },
    marketType: "stock"
  },
  {
    exchange: "BSE",
    date: "2024-05-23",
    name: "Buddha Purnima",
    country: "IN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:15", end: "15:30", timezone: "Asia/Kolkata" },
    marketType: "stock"
  },
  {
    exchange: "BSE",
    date: "2024-06-17",
    name: "Bakri Id",
    country: "IN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:15", end: "15:30", timezone: "Asia/Kolkata" },
    marketType: "stock"
  },
  {
    exchange: "BSE",
    date: "2024-07-17",
    name: "Muharram",
    country: "IN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:15", end: "15:30", timezone: "Asia/Kolkata" },
    marketType: "stock"
  },
  {
    exchange: "BSE",
    date: "2024-08-15",
    name: "Independence Day",
    country: "IN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:15", end: "15:30", timezone: "Asia/Kolkata" },
    marketType: "stock"
  },
  {
    exchange: "BSE",
    date: "2024-08-26",
    name: "Janmashtami",
    country: "IN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:15", end: "15:30", timezone: "Asia/Kolkata" },
    marketType: "stock"
  },
  {
    exchange: "BSE",
    date: "2024-10-02",
    name: "Mahatma Gandhi Jayanti",
    country: "IN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:15", end: "15:30", timezone: "Asia/Kolkata" },
    marketType: "stock"
  },
  {
    exchange: "BSE",
    date: "2024-11-01",
    name: "Diwali Laxmi Pujan",
    country: "IN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:15", end: "15:30", timezone: "Asia/Kolkata" },
    marketType: "stock"
  },
  {
    exchange: "BSE",
    date: "2024-11-15",
    name: "Gurunanak Jayanti",
    country: "IN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:15", end: "15:30", timezone: "Asia/Kolkata" },
    marketType: "stock"
  },
  {
    exchange: "BSE",
    date: "2024-12-25",
    name: "Christmas",
    country: "IN",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:15", end: "15:30", timezone: "Asia/Kolkata" },
    marketType: "stock"
  },

  // BSE - 2025
  {
    exchange: "BSE",
    date: "2025-02-26",
    name: "Mahashivratri",
    country: "IN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:15", end: "15:30", timezone: "Asia/Kolkata" },
    marketType: "stock"
  },
  {
    exchange: "BSE",
    date: "2025-03-14",
    name: "Holi",
    country: "IN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:15", end: "15:30", timezone: "Asia/Kolkata" },
    marketType: "stock"
  },
  {
    exchange: "BSE",
    date: "2025-03-31",
    name: "Id-Ul-Fitr",
    country: "IN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:15", end: "15:30", timezone: "Asia/Kolkata" },
    marketType: "stock"
  },
  {
    exchange: "BSE",
    date: "2025-04-10",
    name: "Mahavir Jayanti",
    country: "IN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:15", end: "15:30", timezone: "Asia/Kolkata" },
    marketType: "stock"
  },
  {
    exchange: "BSE",
    date: "2025-04-14",
    name: "Dr. Baba Saheb Ambedkar Jayanti",
    country: "IN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:15", end: "15:30", timezone: "Asia/Kolkata" },
    marketType: "stock"
  },
  {
    exchange: "BSE",
    date: "2025-04-18",
    name: "Good Friday",
    country: "IN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:15", end: "15:30", timezone: "Asia/Kolkata" },
    marketType: "stock"
  },
  {
    exchange: "BSE",
    date: "2025-05-01",
    name: "Maharashtra Day",
    country: "IN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:15", end: "15:30", timezone: "Asia/Kolkata" },
    marketType: "stock"
  },
  {
    exchange: "BSE",
    date: "2025-05-12",
    name: "Buddha Purnima",
    country: "IN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:15", end: "15:30", timezone: "Asia/Kolkata" },
    marketType: "stock"
  },
  {
    exchange: "BSE",
    date: "2025-06-06",
    name: "Bakri Id",
    country: "IN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:15", end: "15:30", timezone: "Asia/Kolkata" },
    marketType: "stock"
  },
  {
    exchange: "BSE",
    date: "2025-08-15",
    name: "Independence Day",
    country: "IN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:15", end: "15:30", timezone: "Asia/Kolkata" },
    marketType: "stock"
  },
  {
    exchange: "BSE",
    date: "2025-08-27",
    name: "Ganesh Chaturthi",
    country: "IN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:15", end: "15:30", timezone: "Asia/Kolkata" },
    marketType: "stock"
  },
  {
    exchange: "BSE",
    date: "2025-10-02",
    name: "Mahatma Gandhi Jayanti",
    country: "IN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:15", end: "15:30", timezone: "Asia/Kolkata" },
    marketType: "stock"
  },
  {
    exchange: "BSE",
    date: "2025-10-21",
    name: "Diwali Laxmi Pujan",
    country: "IN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:15", end: "15:30", timezone: "Asia/Kolkata" },
    marketType: "stock"
  },
  {
    exchange: "BSE",
    date: "2025-10-22",
    name: "Diwali Balipratipada",
    country: "IN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:15", end: "15:30", timezone: "Asia/Kolkata" },
    marketType: "stock"
  },
  {
    exchange: "BSE",
    date: "2025-11-05",
    name: "Gurupurab",
    country: "IN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:15", end: "15:30", timezone: "Asia/Kolkata" },
    marketType: "stock"
  },
  {
    exchange: "BSE",
    date: "2025-12-25",
    name: "Christmas",
    country: "IN",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:15", end: "15:30", timezone: "Asia/Kolkata" },
    marketType: "stock"
  },

  // JSE (Johannesburg Stock Exchange) - 2024
  {
    exchange: "JSE",
    date: "2024-01-01",
    name: "New Year's Day",
    country: "ZA",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:00", end: "17:00", timezone: "Africa/Johannesburg" },
    marketType: "stock",
    description: "Johannesburg Stock Exchange - Primary South African stock exchange"
  },
  {
    exchange: "JSE",
    date: "2024-03-21",
    name: "Human Rights Day",
    country: "ZA",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:00", end: "17:00", timezone: "Africa/Johannesburg" },
    marketType: "stock"
  },
  {
    exchange: "JSE",
    date: "2024-03-29",
    name: "Good Friday",
    country: "ZA",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:00", end: "17:00", timezone: "Africa/Johannesburg" },
    marketType: "stock"
  },
  {
    exchange: "JSE",
    date: "2024-04-01",
    name: "Family Day",
    country: "ZA",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:00", end: "17:00", timezone: "Africa/Johannesburg" },
    marketType: "stock"
  },
  {
    exchange: "JSE",
    date: "2024-04-27",
    name: "Freedom Day",
    country: "ZA",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:00", end: "17:00", timezone: "Africa/Johannesburg" },
    marketType: "stock"
  },
  {
    exchange: "JSE",
    date: "2024-05-01",
    name: "Workers' Day",
    country: "ZA",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:00", end: "17:00", timezone: "Africa/Johannesburg" },
    marketType: "stock"
  },
  {
    exchange: "JSE",
    date: "2024-06-16",
    name: "Youth Day",
    country: "ZA",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:00", end: "17:00", timezone: "Africa/Johannesburg" },
    marketType: "stock"
  },
  {
    exchange: "JSE",
    date: "2024-08-09",
    name: "National Women's Day",
    country: "ZA",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:00", end: "17:00", timezone: "Africa/Johannesburg" },
    marketType: "stock"
  },
  {
    exchange: "JSE",
    date: "2024-09-24",
    name: "Heritage Day",
    country: "ZA",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:00", end: "17:00", timezone: "Africa/Johannesburg" },
    marketType: "stock"
  },
  {
    exchange: "JSE",
    date: "2024-12-16",
    name: "Day of Reconciliation",
    country: "ZA",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:00", end: "17:00", timezone: "Africa/Johannesburg" },
    marketType: "stock"
  },
  {
    exchange: "JSE",
    date: "2024-12-25",
    name: "Christmas Day",
    country: "ZA",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:00", end: "17:00", timezone: "Africa/Johannesburg" },
    marketType: "stock"
  },
  {
    exchange: "JSE",
    date: "2024-12-26",
    name: "Day of Goodwill",
    country: "ZA",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:00", end: "17:00", timezone: "Africa/Johannesburg" },
    marketType: "stock"
  },

  // JSE - 2025
  {
    exchange: "JSE",
    date: "2025-01-01",
    name: "New Year's Day",
    country: "ZA",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:00", end: "17:00", timezone: "Africa/Johannesburg" },
    marketType: "stock"
  },
  {
    exchange: "JSE",
    date: "2025-03-21",
    name: "Human Rights Day",
    country: "ZA",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:00", end: "17:00", timezone: "Africa/Johannesburg" },
    marketType: "stock"
  },
  {
    exchange: "JSE",
    date: "2025-04-18",
    name: "Good Friday",
    country: "ZA",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:00", end: "17:00", timezone: "Africa/Johannesburg" },
    marketType: "stock"
  },
  {
    exchange: "JSE",
    date: "2025-04-21",
    name: "Family Day",
    country: "ZA",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:00", end: "17:00", timezone: "Africa/Johannesburg" },
    marketType: "stock"
  },
  {
    exchange: "JSE",
    date: "2025-04-27",
    name: "Freedom Day",
    country: "ZA",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:00", end: "17:00", timezone: "Africa/Johannesburg" },
    marketType: "stock"
  },
  {
    exchange: "JSE",
    date: "2025-05-01",
    name: "Workers' Day",
    country: "ZA",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:00", end: "17:00", timezone: "Africa/Johannesburg" },
    marketType: "stock"
  },
  {
    exchange: "JSE",
    date: "2025-06-16",
    name: "Youth Day",
    country: "ZA",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:00", end: "17:00", timezone: "Africa/Johannesburg" },
    marketType: "stock"
  },
  {
    exchange: "JSE",
    date: "2025-08-11",
    name: "National Women's Day",
    country: "ZA",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:00", end: "17:00", timezone: "Africa/Johannesburg" },
    marketType: "stock"
  },
  {
    exchange: "JSE",
    date: "2025-09-24",
    name: "Heritage Day",
    country: "ZA",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:00", end: "17:00", timezone: "Africa/Johannesburg" },
    marketType: "stock"
  },
  {
    exchange: "JSE",
    date: "2025-12-16",
    name: "Day of Reconciliation",
    country: "ZA",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:00", end: "17:00", timezone: "Africa/Johannesburg" },
    marketType: "stock"
  },
  {
    exchange: "JSE",
    date: "2025-12-25",
    name: "Christmas Day",
    country: "ZA",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:00", end: "17:00", timezone: "Africa/Johannesburg" },
    marketType: "stock"
  },
  {
    exchange: "JSE",
    date: "2025-12-26",
    name: "Day of Goodwill",
    country: "ZA",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:00", end: "17:00", timezone: "Africa/Johannesburg" },
    marketType: "stock"
  },

  // Deutsche Börse (Frankfurt Stock Exchange) - 2024
  {
    exchange: "Deutsche Börse",
    date: "2024-01-01",
    name: "New Year's Day",
    country: "DE",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:00", end: "17:30", timezone: "Europe/Berlin" },
    marketType: "stock",
    description: "Deutsche Börse - Primary German stock exchange in Frankfurt"
  },
  {
    exchange: "Deutsche Börse",
    date: "2024-03-29",
    name: "Good Friday",
    country: "DE",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:00", end: "17:30", timezone: "Europe/Berlin" },
    marketType: "stock"
  },
  {
    exchange: "Deutsche Börse",
    date: "2024-04-01",
    name: "Easter Monday",
    country: "DE",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:00", end: "17:30", timezone: "Europe/Berlin" },
    marketType: "stock"
  },
  {
    exchange: "Deutsche Börse",
    date: "2024-05-01",
    name: "Labour Day",
    country: "DE",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:00", end: "17:30", timezone: "Europe/Berlin" },
    marketType: "stock"
  },
  {
    exchange: "Deutsche Börse",
    date: "2024-12-24",
    name: "Christmas Eve",
    country: "DE",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:00", end: "17:30", timezone: "Europe/Berlin" },
    marketType: "stock"
  },
  {
    exchange: "Deutsche Börse",
    date: "2024-12-25",
    name: "Christmas Day",
    country: "DE",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:00", end: "17:30", timezone: "Europe/Berlin" },
    marketType: "stock"
  },
  {
    exchange: "Deutsche Börse",
    date: "2024-12-26",
    name: "Boxing Day",
    country: "DE",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:00", end: "17:30", timezone: "Europe/Berlin" },
    marketType: "stock"
  },
  {
    exchange: "Deutsche Börse",
    date: "2024-12-31",
    name: "New Year's Eve",
    country: "DE",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:00", end: "17:30", timezone: "Europe/Berlin" },
    marketType: "stock"
  },

  // Deutsche Börse - 2025
  {
    exchange: "Deutsche Börse",
    date: "2025-01-01",
    name: "New Year's Day",
    country: "DE",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:00", end: "17:30", timezone: "Europe/Berlin" },
    marketType: "stock"
  },
  {
    exchange: "Deutsche Börse",
    date: "2025-04-18",
    name: "Good Friday",
    country: "DE",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:00", end: "17:30", timezone: "Europe/Berlin" },
    marketType: "stock"
  },
  {
    exchange: "Deutsche Börse",
    date: "2025-04-21",
    name: "Easter Monday",
    country: "DE",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:00", end: "17:30", timezone: "Europe/Berlin" },
    marketType: "stock"
  },
  {
    exchange: "Deutsche Börse",
    date: "2025-05-01",
    name: "Labour Day",
    country: "DE",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:00", end: "17:30", timezone: "Europe/Berlin" },
    marketType: "stock"
  },
  {
    exchange: "Deutsche Börse",
    date: "2025-12-24",
    name: "Christmas Eve",
    country: "DE",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:00", end: "17:30", timezone: "Europe/Berlin" },
    marketType: "stock"
  },
  {
    exchange: "Deutsche Börse",
    date: "2025-12-25",
    name: "Christmas Day",
    country: "DE",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:00", end: "17:30", timezone: "Europe/Berlin" },
    marketType: "stock"
  },
  {
    exchange: "Deutsche Börse",
    date: "2025-12-26",
    name: "Boxing Day",
    country: "DE",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:00", end: "17:30", timezone: "Europe/Berlin" },
    marketType: "stock"
  },
  {
    exchange: "Deutsche Börse",
    date: "2025-12-31",
    name: "New Year's Eve",
    country: "DE",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:00", end: "17:30", timezone: "Europe/Berlin" },
    marketType: "stock"
  },

  // SIX Swiss Exchange - 2024
  {
    exchange: "SIX Swiss Exchange",
    date: "2024-01-01",
    name: "New Year's Day",
    country: "CH",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:00", end: "17:30", timezone: "Europe/Zurich" },
    marketType: "stock",
    description: "SIX Swiss Exchange - Primary Swiss stock exchange in Zurich"
  },
  {
    exchange: "SIX Swiss Exchange",
    date: "2024-01-02",
    name: "Berchtold's Day",
    country: "CH",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:00", end: "17:30", timezone: "Europe/Zurich" },
    marketType: "stock"
  },
  {
    exchange: "SIX Swiss Exchange",
    date: "2024-03-29",
    name: "Good Friday",
    country: "CH",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:00", end: "17:30", timezone: "Europe/Zurich" },
    marketType: "stock"
  },
  {
    exchange: "SIX Swiss Exchange",
    date: "2024-04-01",
    name: "Easter Monday",
    country: "CH",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:00", end: "17:30", timezone: "Europe/Zurich" },
    marketType: "stock"
  },
  {
    exchange: "SIX Swiss Exchange",
    date: "2024-05-01",
    name: "Labor Day",
    country: "CH",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:00", end: "17:30", timezone: "Europe/Zurich" },
    marketType: "stock"
  },
  {
    exchange: "SIX Swiss Exchange",
    date: "2024-05-09",
    name: "Ascension Day",
    country: "CH",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:00", end: "17:30", timezone: "Europe/Zurich" },
    marketType: "stock"
  },
  {
    exchange: "SIX Swiss Exchange",
    date: "2024-05-20",
    name: "Whit Monday",
    country: "CH",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:00", end: "17:30", timezone: "Europe/Zurich" },
    marketType: "stock"
  },
  {
    exchange: "SIX Swiss Exchange",
    date: "2024-08-01",
    name: "Swiss National Day",
    country: "CH",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:00", end: "17:30", timezone: "Europe/Zurich" },
    marketType: "stock"
  },
  {
    exchange: "SIX Swiss Exchange",
    date: "2024-12-24",
    name: "Christmas Eve",
    country: "CH",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:00", end: "17:30", timezone: "Europe/Zurich" },
    marketType: "stock"
  },
  {
    exchange: "SIX Swiss Exchange",
    date: "2024-12-25",
    name: "Christmas Day",
    country: "CH",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:00", end: "17:30", timezone: "Europe/Zurich" },
    marketType: "stock"
  },
  {
    exchange: "SIX Swiss Exchange",
    date: "2024-12-26",
    name: "St. Stephen's Day",
    country: "CH",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:00", end: "17:30", timezone: "Europe/Zurich" },
    marketType: "stock"
  },
  {
    exchange: "SIX Swiss Exchange",
    date: "2024-12-31",
    name: "New Year's Eve",
    country: "CH",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "09:00", end: "17:30", timezone: "Europe/Zurich" },
    marketType: "stock"
  },

  // SIX Swiss Exchange - 2025
  {
    exchange: "SIX Swiss Exchange",
    date: "2025-01-01",
    name: "New Year's Day",
    country: "CH",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:00", end: "17:30", timezone: "Europe/Zurich" },
    marketType: "stock"
  },
  {
    exchange: "SIX Swiss Exchange",
    date: "2025-01-02",
    name: "Berchtold's Day",
    country: "CH",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:00", end: "17:30", timezone: "Europe/Zurich" },
    marketType: "stock"
  },
  {
    exchange: "SIX Swiss Exchange",
    date: "2025-04-18",
    name: "Good Friday",
    country: "CH",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:00", end: "17:30", timezone: "Europe/Zurich" },
    marketType: "stock"
  },
  {
    exchange: "SIX Swiss Exchange",
    date: "2025-04-21",
    name: "Easter Monday",
    country: "CH",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:00", end: "17:30", timezone: "Europe/Zurich" },
    marketType: "stock"
  },
  {
    exchange: "SIX Swiss Exchange",
    date: "2025-05-01",
    name: "Labor Day",
    country: "CH",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:00", end: "17:30", timezone: "Europe/Zurich" },
    marketType: "stock"
  },
  {
    exchange: "SIX Swiss Exchange",
    date: "2025-05-29",
    name: "Ascension Day",
    country: "CH",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:00", end: "17:30", timezone: "Europe/Zurich" },
    marketType: "stock"
  },
  {
    exchange: "SIX Swiss Exchange",
    date: "2025-06-09",
    name: "Whit Monday",
    country: "CH",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:00", end: "17:30", timezone: "Europe/Zurich" },
    marketType: "stock"
  },
  {
    exchange: "SIX Swiss Exchange",
    date: "2025-08-01",
    name: "Swiss National Day",
    country: "CH",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:00", end: "17:30", timezone: "Europe/Zurich" },
    marketType: "stock"
  },
  {
    exchange: "SIX Swiss Exchange",
    date: "2025-12-24",
    name: "Christmas Eve",
    country: "CH",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:00", end: "17:30", timezone: "Europe/Zurich" },
    marketType: "stock"
  },
  {
    exchange: "SIX Swiss Exchange",
    date: "2025-12-25",
    name: "Christmas Day",
    country: "CH",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:00", end: "17:30", timezone: "Europe/Zurich" },
    marketType: "stock"
  },
  {
    exchange: "SIX Swiss Exchange",
    date: "2025-12-26",
    name: "St. Stephen's Day",
    country: "CH",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:00", end: "17:30", timezone: "Europe/Zurich" },
    marketType: "stock"
  },
  {
    exchange: "SIX Swiss Exchange",
    date: "2025-12-31",
    name: "New Year's Eve",
    country: "CH",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "09:00", end: "17:30", timezone: "Europe/Zurich" },
    marketType: "stock"
  },

  // B3 (Brasil Bolsa Balcão) - 2024
  {
    exchange: "B3",
    date: "2024-01-01",
    name: "New Year's Day",
    country: "BR",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "10:00", end: "17:00", timezone: "America/Sao_Paulo" },
    marketType: "stock",
    description: "B3 Brasil Bolsa Balcão - Primary Brazilian stock exchange"
  },
  {
    exchange: "B3",
    date: "2024-02-12",
    name: "Carnival Monday",
    country: "BR",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "10:00", end: "17:00", timezone: "America/Sao_Paulo" },
    marketType: "stock"
  },
  {
    exchange: "B3",
    date: "2024-02-13",
    name: "Carnival Tuesday",
    country: "BR",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "10:00", end: "17:00", timezone: "America/Sao_Paulo" },
    marketType: "stock"
  },
  {
    exchange: "B3",
    date: "2024-03-29",
    name: "Good Friday",
    country: "BR",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "10:00", end: "17:00", timezone: "America/Sao_Paulo" },
    marketType: "stock"
  },
  {
    exchange: "B3",
    date: "2024-05-30",
    name: "Corpus Christi",
    country: "BR",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "10:00", end: "17:00", timezone: "America/Sao_Paulo" },
    marketType: "stock"
  },
  {
    exchange: "B3",
    date: "2024-11-15",
    name: "Republic Day",
    country: "BR",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "10:00", end: "17:00", timezone: "America/Sao_Paulo" },
    marketType: "stock"
  },
  {
    exchange: "B3",
    date: "2024-11-20",
    name: "Black Consciousness Day",
    country: "BR",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "10:00", end: "17:00", timezone: "America/Sao_Paulo" },
    marketType: "stock"
  },
  {
    exchange: "B3",
    date: "2024-12-25",
    name: "Christmas",
    country: "BR",
    isHalfDay: false,
    year: 2024,
    tradingHours: { start: "10:00", end: "17:00", timezone: "America/Sao_Paulo" },
    marketType: "stock"
  },

  // B3 - 2025
  {
    exchange: "B3",
    date: "2025-01-01",
    name: "New Year's Day",
    country: "BR",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "10:00", end: "17:00", timezone: "America/Sao_Paulo" },
    marketType: "stock"
  },
  {
    exchange: "B3",
    date: "2025-03-03",
    name: "Carnival Monday",
    country: "BR",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "10:00", end: "17:00", timezone: "America/Sao_Paulo" },
    marketType: "stock"
  },
  {
    exchange: "B3",
    date: "2025-03-04",
    name: "Carnival Tuesday",
    country: "BR",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "10:00", end: "17:00", timezone: "America/Sao_Paulo" },
    marketType: "stock"
  },
  {
    exchange: "B3",
    date: "2025-04-18",
    name: "Good Friday",
    country: "BR",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "10:00", end: "17:00", timezone: "America/Sao_Paulo" },
    marketType: "stock"
  },
  {
    exchange: "B3",
    date: "2025-06-19",
    name: "Corpus Christi",
    country: "BR",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "10:00", end: "17:00", timezone: "America/Sao_Paulo" },
    marketType: "stock"
  },
  {
    exchange: "B3",
    date: "2025-11-15",
    name: "Republic Day",
    country: "BR",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "10:00", end: "17:00", timezone: "America/Sao_Paulo" },
    marketType: "stock"
  },
  {
    exchange: "B3",
    date: "2025-11-20",
    name: "Black Consciousness Day",
    country: "BR",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "10:00", end: "17:00", timezone: "America/Sao_Paulo" },
    marketType: "stock"
  },
  {
    exchange: "B3",
    date: "2025-12-25",
    name: "Christmas",
    country: "BR",
    isHalfDay: false,
    year: 2025,
    tradingHours: { start: "10:00", end: "17:00", timezone: "America/Sao_Paulo" },
    marketType: "stock"
  },
];

async function populateStockExchangeData() {
  try {
    console.log('Starting to populate stock exchange data...');
    console.log(`Total holidays to insert: ${stockExchangeData.length}`);

    const result = await storage.createBatchStockExchangeHolidays(stockExchangeData);

    console.log(`Successfully populated ${result.length} stock exchange holidays`);
    console.log('\nBreakdown by exchange:');
    
    const exchangeCounts = stockExchangeData.reduce((acc, holiday) => {
      acc[holiday.exchange] = (acc[holiday.exchange] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    Object.entries(exchangeCounts).forEach(([exchange, count]) => {
      console.log(`  ${exchange}: ${count} holidays`);
    });

    console.log('\nData population complete!');
  } catch (error) {
    console.error('Error populating stock exchange data:', error);
    throw error;
  }
}

populateStockExchangeData()
  .then(() => {
    console.log('Script completed successfully');
    process.exit(0);
  })
  .catch((error) => {
    console.error('Script failed:', error);
    process.exit(1);
  });
