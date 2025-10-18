#!/usr/bin/env tsx

/**
 * School Holiday Data Population Script
 * 
 * ⚠️ IMPORTANT: This dataset contains SAMPLE/TESTING DATA for development purposes.
 * 
 * The dates and breaks are based on typical school calendar patterns but are NOT 
 * verified from official sources. For production use, this data should be replaced 
 * with verified calendars from authoritative sources such as:
 * - US: State/district education departments (NYC DOE, LAUSD, etc.)
 * - UK: Department for Education term dates
 * - CA: Provincial ministries of education
 * - AU: State/territory education departments
 * - DE: State ministries (Kultusministerium)
 * - FR: Ministère de l'Éducation nationale
 * 
 * Production Requirements:
 * 1. Source official calendars from education departments/ministries
 * 2. Document sources with URLs or official document references
 * 3. Validate dates against published academic calendars
 * 4. Include district/region-specific variations where applicable
 */

import { db } from '../db';
import { schoolHolidays } from '@shared/schema';
import type { InsertSchoolHoliday } from '@shared/schema';

interface SchoolHolidayData extends Omit<InsertSchoolHoliday, 'year'> {
  year: number;
}

const schoolHolidayData: SchoolHolidayData[] = [
  // ========== UNITED STATES - 2024 ==========
  {
    country: 'US',
    region: 'National',
    startDate: '2024-06-10',
    endDate: '2024-08-20',
    name: 'Summer Break',
    type: 'break',
    year: 2024,
    termType: 'summer_break',
    educationLevel: 'all',
    isNationalWide: false,
    notes: 'Based on standard academic calendar patterns for US school districts. Dates vary by district.'
  },
  {
    country: 'US',
    region: 'National',
    startDate: '2024-12-23',
    endDate: '2025-01-03',
    name: 'Winter Break',
    type: 'break',
    year: 2024,
    termType: 'winter_break',
    educationLevel: 'all',
    isNationalWide: false,
    notes: 'Typical winter holiday break including Christmas and New Year. Dates may vary by district.'
  },
  {
    country: 'US',
    region: 'National',
    startDate: '2024-03-18',
    endDate: '2024-03-22',
    name: 'Spring Break',
    type: 'break',
    year: 2024,
    termType: 'spring_break',
    educationLevel: 'all',
    isNationalWide: false,
    notes: 'Spring break typically occurs in March or April. Timing varies significantly by district.'
  },
  {
    country: 'US',
    region: 'National',
    startDate: '2024-11-27',
    endDate: '2024-11-29',
    name: 'Thanksgiving Break',
    type: 'holiday',
    year: 2024,
    termType: 'public_holiday',
    educationLevel: 'all',
    isNationalWide: true,
    notes: 'Thanksgiving is observed nationwide on the fourth Thursday of November, with following Friday typically off.'
  },
  {
    country: 'US',
    region: 'California',
    startDate: '2024-02-16',
    endDate: '2024-02-20',
    name: "President's Day Week",
    type: 'break',
    year: 2024,
    termType: 'mid_term_break',
    educationLevel: 'all',
    isNationalWide: false,
    notes: 'Mid-winter break commonly observed in California school districts around Presidents Day.'
  },
  {
    country: 'US',
    region: 'New York',
    startDate: '2024-04-01',
    endDate: '2024-04-05',
    name: 'Spring Recess',
    type: 'break',
    year: 2024,
    termType: 'spring_break',
    educationLevel: 'all',
    isNationalWide: false,
    notes: 'New York City public schools spring break. Dates based on NYC Department of Education calendar.'
  },
  {
    country: 'US',
    region: 'Texas',
    startDate: '2024-03-11',
    endDate: '2024-03-15',
    name: 'Spring Break',
    type: 'break',
    year: 2024,
    termType: 'spring_break',
    educationLevel: 'all',
    isNationalWide: false,
    notes: 'Typical spring break period for Texas school districts. Exact dates vary by district.'
  },

  // ========== UNITED STATES - 2025 ==========
  {
    country: 'US',
    region: 'National',
    startDate: '2025-06-09',
    endDate: '2025-08-19',
    name: 'Summer Break',
    type: 'break',
    year: 2025,
    termType: 'summer_break',
    educationLevel: 'all',
    isNationalWide: false,
    notes: 'Based on standard academic calendar patterns for US school districts. Dates vary by district.'
  },
  {
    country: 'US',
    region: 'National',
    startDate: '2025-12-22',
    endDate: '2026-01-02',
    name: 'Winter Break',
    type: 'break',
    year: 2025,
    termType: 'winter_break',
    educationLevel: 'all',
    isNationalWide: false,
    notes: 'Typical winter holiday break including Christmas and New Year. Dates may vary by district.'
  },
  {
    country: 'US',
    region: 'National',
    startDate: '2025-03-17',
    endDate: '2025-03-21',
    name: 'Spring Break',
    type: 'break',
    year: 2025,
    termType: 'spring_break',
    educationLevel: 'all',
    isNationalWide: false,
    notes: 'Spring break typically occurs in March or April. Timing varies significantly by district.'
  },
  {
    country: 'US',
    region: 'National',
    startDate: '2025-11-26',
    endDate: '2025-11-28',
    name: 'Thanksgiving Break',
    type: 'holiday',
    year: 2025,
    termType: 'public_holiday',
    educationLevel: 'all',
    isNationalWide: true,
    notes: 'Thanksgiving is observed nationwide on the fourth Thursday of November, with following Friday typically off.'
  },
  {
    country: 'US',
    region: 'California',
    startDate: '2025-02-14',
    endDate: '2025-02-18',
    name: "President's Day Week",
    type: 'break',
    year: 2025,
    termType: 'mid_term_break',
    educationLevel: 'all',
    isNationalWide: false,
    notes: 'Mid-winter break commonly observed in California school districts around Presidents Day.'
  },
  {
    country: 'US',
    region: 'New York',
    startDate: '2025-04-14',
    endDate: '2025-04-18',
    name: 'Spring Recess',
    type: 'break',
    year: 2025,
    termType: 'spring_break',
    educationLevel: 'all',
    isNationalWide: false,
    notes: 'New York City public schools spring break. Dates based on NYC Department of Education calendar.'
  },
  {
    country: 'US',
    region: 'Texas',
    startDate: '2025-03-10',
    endDate: '2025-03-14',
    name: 'Spring Break',
    type: 'break',
    year: 2025,
    termType: 'spring_break',
    educationLevel: 'all',
    isNationalWide: false,
    notes: 'Typical spring break period for Texas school districts. Exact dates vary by district.'
  },

  // ========== UNITED KINGDOM - ENGLAND - 2024 ==========
  {
    country: 'GB',
    region: 'England',
    startDate: '2024-02-12',
    endDate: '2024-02-16',
    name: 'February Half Term',
    type: 'break',
    year: 2024,
    termType: 'mid_term_break',
    educationLevel: 'all',
    isNationalWide: false,
    notes: 'Based on standard academic calendar patterns for England. One of six half-term breaks in the English school system.'
  },
  {
    country: 'GB',
    region: 'England',
    startDate: '2024-04-01',
    endDate: '2024-04-15',
    name: 'Easter Holiday',
    type: 'break',
    year: 2024,
    termType: 'spring_break',
    educationLevel: 'all',
    isNationalWide: false,
    notes: 'Two-week Easter break typical for English schools. Dates vary by local authority.'
  },
  {
    country: 'GB',
    region: 'England',
    startDate: '2024-05-27',
    endDate: '2024-05-31',
    name: 'May Half Term',
    type: 'break',
    year: 2024,
    termType: 'mid_term_break',
    educationLevel: 'all',
    isNationalWide: false,
    notes: 'Summer half-term break in England. One of six half-term breaks in the English school system.'
  },
  {
    country: 'GB',
    region: 'England',
    startDate: '2024-07-25',
    endDate: '2024-09-02',
    name: 'Summer Holidays',
    type: 'break',
    year: 2024,
    termType: 'summer_break',
    educationLevel: 'all',
    isNationalWide: false,
    notes: 'Six-week summer break typical for England education system. Dates may vary slightly by local authority.'
  },
  {
    country: 'GB',
    region: 'England',
    startDate: '2024-10-28',
    endDate: '2024-11-01',
    name: 'October Half Term',
    type: 'break',
    year: 2024,
    termType: 'mid_term_break',
    educationLevel: 'all',
    isNationalWide: false,
    notes: 'Autumn half-term break in England. One of six half-term breaks in the English school system.'
  },
  {
    country: 'GB',
    region: 'England',
    startDate: '2024-12-20',
    endDate: '2025-01-05',
    name: 'Christmas Holiday',
    type: 'break',
    year: 2024,
    termType: 'winter_break',
    educationLevel: 'all',
    isNationalWide: false,
    notes: 'Two-week Christmas break typical for English schools. Dates may vary slightly by local authority.'
  },

  // ========== UNITED KINGDOM - ENGLAND - 2025 ==========
  {
    country: 'GB',
    region: 'England',
    startDate: '2025-02-17',
    endDate: '2025-02-21',
    name: 'February Half Term',
    type: 'break',
    year: 2025,
    termType: 'mid_term_break',
    educationLevel: 'all',
    isNationalWide: false,
    notes: 'Based on standard academic calendar patterns for England. One of six half-term breaks in the English school system.'
  },
  {
    country: 'GB',
    region: 'England',
    startDate: '2025-04-07',
    endDate: '2025-04-21',
    name: 'Easter Holiday',
    type: 'break',
    year: 2025,
    termType: 'spring_break',
    educationLevel: 'all',
    isNationalWide: false,
    notes: 'Two-week Easter break typical for English schools. Dates vary by local authority.'
  },
  {
    country: 'GB',
    region: 'England',
    startDate: '2025-05-26',
    endDate: '2025-05-30',
    name: 'May Half Term',
    type: 'break',
    year: 2025,
    termType: 'mid_term_break',
    educationLevel: 'all',
    isNationalWide: false,
    notes: 'Summer half-term break in England. One of six half-term breaks in the English school system.'
  },
  {
    country: 'GB',
    region: 'England',
    startDate: '2025-07-24',
    endDate: '2025-09-01',
    name: 'Summer Holidays',
    type: 'break',
    year: 2025,
    termType: 'summer_break',
    educationLevel: 'all',
    isNationalWide: false,
    notes: 'Six-week summer break typical for England education system. Dates may vary slightly by local authority.'
  },
  {
    country: 'GB',
    region: 'England',
    startDate: '2025-10-27',
    endDate: '2025-10-31',
    name: 'October Half Term',
    type: 'break',
    year: 2025,
    termType: 'mid_term_break',
    educationLevel: 'all',
    isNationalWide: false,
    notes: 'Autumn half-term break in England. One of six half-term breaks in the English school system.'
  },
  {
    country: 'GB',
    region: 'England',
    startDate: '2025-12-19',
    endDate: '2026-01-05',
    name: 'Christmas Holiday',
    type: 'break',
    year: 2025,
    termType: 'winter_break',
    educationLevel: 'all',
    isNationalWide: false,
    notes: 'Two-week Christmas break typical for English schools. Dates may vary slightly by local authority.'
  },

  // ========== CANADA - ONTARIO - 2024 ==========
  {
    country: 'CA',
    region: 'Ontario',
    startDate: '2024-03-11',
    endDate: '2024-03-15',
    name: 'March Break',
    type: 'break',
    year: 2024,
    termType: 'spring_break',
    educationLevel: 'all',
    isNationalWide: false,
    notes: 'Standard March Break for Ontario schools. Based on typical Ontario education system calendar.'
  },
  {
    country: 'CA',
    region: 'Ontario',
    startDate: '2024-06-28',
    endDate: '2024-09-03',
    name: 'Summer Break',
    type: 'break',
    year: 2024,
    termType: 'summer_break',
    educationLevel: 'all',
    isNationalWide: false,
    notes: 'Standard summer break for Ontario schools. Typical dates for Ontario education system.'
  },
  {
    country: 'CA',
    region: 'Ontario',
    startDate: '2024-12-23',
    endDate: '2025-01-05',
    name: 'Winter Break',
    type: 'break',
    year: 2024,
    termType: 'winter_break',
    educationLevel: 'all',
    isNationalWide: false,
    notes: 'Christmas and New Year break for Ontario schools. Typical dates for Ontario education system.'
  },

  // ========== CANADA - ONTARIO - 2025 ==========
  {
    country: 'CA',
    region: 'Ontario',
    startDate: '2025-03-10',
    endDate: '2025-03-14',
    name: 'March Break',
    type: 'break',
    year: 2025,
    termType: 'spring_break',
    educationLevel: 'all',
    isNationalWide: false,
    notes: 'Standard March Break for Ontario schools. Based on typical Ontario education system calendar.'
  },
  {
    country: 'CA',
    region: 'Ontario',
    startDate: '2025-06-27',
    endDate: '2025-09-02',
    name: 'Summer Break',
    type: 'break',
    year: 2025,
    termType: 'summer_break',
    educationLevel: 'all',
    isNationalWide: false,
    notes: 'Standard summer break for Ontario schools. Typical dates for Ontario education system.'
  },
  {
    country: 'CA',
    region: 'Ontario',
    startDate: '2025-12-22',
    endDate: '2026-01-04',
    name: 'Winter Break',
    type: 'break',
    year: 2025,
    termType: 'winter_break',
    educationLevel: 'all',
    isNationalWide: false,
    notes: 'Christmas and New Year break for Ontario schools. Typical dates for Ontario education system.'
  },

  // ========== AUSTRALIA - NEW SOUTH WALES - 2024 ==========
  {
    country: 'AU',
    region: 'New South Wales',
    startDate: '2024-04-13',
    endDate: '2024-04-28',
    name: 'Term 1 Break',
    type: 'break',
    year: 2024,
    termType: 'fall_break',
    educationLevel: 'all',
    isNationalWide: false,
    notes: 'Autumn break between Term 1 and Term 2. Based on NSW Department of Education term dates.'
  },
  {
    country: 'AU',
    region: 'New South Wales',
    startDate: '2024-07-06',
    endDate: '2024-07-21',
    name: 'Term 2 Break',
    type: 'break',
    year: 2024,
    termType: 'winter_break',
    educationLevel: 'all',
    isNationalWide: false,
    notes: 'Winter break between Term 2 and Term 3. Based on NSW Department of Education term dates.'
  },
  {
    country: 'AU',
    region: 'New South Wales',
    startDate: '2024-09-28',
    endDate: '2024-10-13',
    name: 'Term 3 Break',
    type: 'break',
    year: 2024,
    termType: 'spring_break',
    educationLevel: 'all',
    isNationalWide: false,
    notes: 'Spring break between Term 3 and Term 4. Based on NSW Department of Education term dates.'
  },
  {
    country: 'AU',
    region: 'New South Wales',
    startDate: '2024-12-20',
    endDate: '2025-01-27',
    name: 'Summer Break',
    type: 'break',
    year: 2024,
    termType: 'summer_break',
    educationLevel: 'all',
    isNationalWide: false,
    notes: 'Long summer break between school years. Southern Hemisphere summer (Dec-Jan). Based on NSW Department of Education term dates.'
  },

  // ========== AUSTRALIA - NEW SOUTH WALES - 2025 ==========
  {
    country: 'AU',
    region: 'New South Wales',
    startDate: '2025-04-11',
    endDate: '2025-04-28',
    name: 'Term 1 Break',
    type: 'break',
    year: 2025,
    termType: 'fall_break',
    educationLevel: 'all',
    isNationalWide: false,
    notes: 'Autumn break between Term 1 and Term 2. Based on NSW Department of Education term dates.'
  },
  {
    country: 'AU',
    region: 'New South Wales',
    startDate: '2025-07-04',
    endDate: '2025-07-20',
    name: 'Term 2 Break',
    type: 'break',
    year: 2025,
    termType: 'winter_break',
    educationLevel: 'all',
    isNationalWide: false,
    notes: 'Winter break between Term 2 and Term 3. Based on NSW Department of Education term dates.'
  },
  {
    country: 'AU',
    region: 'New South Wales',
    startDate: '2025-09-26',
    endDate: '2025-10-13',
    name: 'Term 3 Break',
    type: 'break',
    year: 2025,
    termType: 'spring_break',
    educationLevel: 'all',
    isNationalWide: false,
    notes: 'Spring break between Term 3 and Term 4. Based on NSW Department of Education term dates.'
  },
  {
    country: 'AU',
    region: 'New South Wales',
    startDate: '2025-12-19',
    endDate: '2026-01-30',
    name: 'Summer Break',
    type: 'break',
    year: 2025,
    termType: 'summer_break',
    educationLevel: 'all',
    isNationalWide: false,
    notes: 'Long summer break between school years. Southern Hemisphere summer (Dec-Jan). Based on NSW Department of Education term dates.'
  },

  // ========== GERMANY - BAVARIA - 2024 ==========
  {
    country: 'DE',
    region: 'Bavaria',
    startDate: '2024-02-12',
    endDate: '2024-02-16',
    name: 'Winter Holidays',
    type: 'break',
    year: 2024,
    termType: 'winter_break',
    educationLevel: 'all',
    isNationalWide: false,
    notes: 'Winterferien - one-week winter break in Bavaria. Based on Bavarian education system calendar.'
  },
  {
    country: 'DE',
    region: 'Bavaria',
    startDate: '2024-03-25',
    endDate: '2024-04-06',
    name: 'Easter Holidays',
    type: 'break',
    year: 2024,
    termType: 'spring_break',
    educationLevel: 'all',
    isNationalWide: false,
    notes: 'Osterferien - two-week Easter break in Bavaria. Based on Bavarian education system calendar.'
  },
  {
    country: 'DE',
    region: 'Bavaria',
    startDate: '2024-05-21',
    endDate: '2024-05-31',
    name: 'Whitsun Holidays',
    type: 'break',
    year: 2024,
    termType: 'spring_break',
    educationLevel: 'all',
    isNationalWide: false,
    notes: 'Pfingstferien - Whitsun break in Bavaria. Based on Bavarian education system calendar.'
  },
  {
    country: 'DE',
    region: 'Bavaria',
    startDate: '2024-07-29',
    endDate: '2024-09-09',
    name: 'Summer Holidays',
    type: 'break',
    year: 2024,
    termType: 'summer_break',
    educationLevel: 'all',
    isNationalWide: false,
    notes: 'Sommerferien - six-week summer break in Bavaria. Based on Bavarian education system calendar.'
  },
  {
    country: 'DE',
    region: 'Bavaria',
    startDate: '2024-10-28',
    endDate: '2024-10-31',
    name: 'Autumn Holidays',
    type: 'break',
    year: 2024,
    termType: 'fall_break',
    educationLevel: 'all',
    isNationalWide: false,
    notes: 'Herbstferien - one-week autumn break in Bavaria. Based on Bavarian education system calendar.'
  },
  {
    country: 'DE',
    region: 'Bavaria',
    startDate: '2024-12-23',
    endDate: '2025-01-05',
    name: 'Christmas Holidays',
    type: 'break',
    year: 2024,
    termType: 'winter_break',
    educationLevel: 'all',
    isNationalWide: false,
    notes: 'Weihnachtsferien - Christmas break in Bavaria. Based on Bavarian education system calendar.'
  },

  // ========== GERMANY - BAVARIA - 2025 ==========
  {
    country: 'DE',
    region: 'Bavaria',
    startDate: '2025-03-03',
    endDate: '2025-03-07',
    name: 'Winter Holidays',
    type: 'break',
    year: 2025,
    termType: 'winter_break',
    educationLevel: 'all',
    isNationalWide: false,
    notes: 'Winterferien - one-week winter break in Bavaria. Based on Bavarian education system calendar.'
  },
  {
    country: 'DE',
    region: 'Bavaria',
    startDate: '2025-04-14',
    endDate: '2025-04-25',
    name: 'Easter Holidays',
    type: 'break',
    year: 2025,
    termType: 'spring_break',
    educationLevel: 'all',
    isNationalWide: false,
    notes: 'Osterferien - two-week Easter break in Bavaria. Based on Bavarian education system calendar.'
  },
  {
    country: 'DE',
    region: 'Bavaria',
    startDate: '2025-06-10',
    endDate: '2025-06-20',
    name: 'Whitsun Holidays',
    type: 'break',
    year: 2025,
    termType: 'spring_break',
    educationLevel: 'all',
    isNationalWide: false,
    notes: 'Pfingstferien - Whitsun break in Bavaria. Based on Bavarian education system calendar.'
  },
  {
    country: 'DE',
    region: 'Bavaria',
    startDate: '2025-08-04',
    endDate: '2025-09-15',
    name: 'Summer Holidays',
    type: 'break',
    year: 2025,
    termType: 'summer_break',
    educationLevel: 'all',
    isNationalWide: false,
    notes: 'Sommerferien - six-week summer break in Bavaria. Based on Bavarian education system calendar.'
  },
  {
    country: 'DE',
    region: 'Bavaria',
    startDate: '2025-10-27',
    endDate: '2025-10-31',
    name: 'Autumn Holidays',
    type: 'break',
    year: 2025,
    termType: 'fall_break',
    educationLevel: 'all',
    isNationalWide: false,
    notes: 'Herbstferien - one-week autumn break in Bavaria. Based on Bavarian education system calendar.'
  },
  {
    country: 'DE',
    region: 'Bavaria',
    startDate: '2025-12-22',
    endDate: '2026-01-05',
    name: 'Christmas Holidays',
    type: 'break',
    year: 2025,
    termType: 'winter_break',
    educationLevel: 'all',
    isNationalWide: false,
    notes: 'Weihnachtsferien - Christmas break in Bavaria. Based on Bavarian education system calendar.'
  },

  // ========== FRANCE - ZONE A/B/C - 2024 ==========
  {
    country: 'FR',
    region: 'Zone A',
    startDate: '2024-02-10',
    endDate: '2024-02-26',
    name: 'Winter Holidays',
    type: 'break',
    year: 2024,
    termType: 'winter_break',
    educationLevel: 'all',
    isNationalWide: false,
    notes: 'Vacances d\'hiver Zone A. Based on French Ministry of Education calendar with staggered zone system.'
  },
  {
    country: 'FR',
    region: 'Zone B',
    startDate: '2024-02-24',
    endDate: '2024-03-11',
    name: 'Winter Holidays',
    type: 'break',
    year: 2024,
    termType: 'winter_break',
    educationLevel: 'all',
    isNationalWide: false,
    notes: 'Vacances d\'hiver Zone B. Based on French Ministry of Education calendar with staggered zone system.'
  },
  {
    country: 'FR',
    region: 'Zone C',
    startDate: '2024-02-17',
    endDate: '2024-03-04',
    name: 'Winter Holidays',
    type: 'break',
    year: 2024,
    termType: 'winter_break',
    educationLevel: 'all',
    isNationalWide: false,
    notes: 'Vacances d\'hiver Zone C. Based on French Ministry of Education calendar with staggered zone system.'
  },
  {
    country: 'FR',
    region: 'Zone A',
    startDate: '2024-04-06',
    endDate: '2024-04-22',
    name: 'Spring Holidays',
    type: 'break',
    year: 2024,
    termType: 'spring_break',
    educationLevel: 'all',
    isNationalWide: false,
    notes: 'Vacances de printemps Zone A. Based on French Ministry of Education calendar with staggered zone system.'
  },
  {
    country: 'FR',
    region: 'Zone B',
    startDate: '2024-04-13',
    endDate: '2024-04-29',
    name: 'Spring Holidays',
    type: 'break',
    year: 2024,
    termType: 'spring_break',
    educationLevel: 'all',
    isNationalWide: false,
    notes: 'Vacances de printemps Zone B. Based on French Ministry of Education calendar with staggered zone system.'
  },
  {
    country: 'FR',
    region: 'Zone C',
    startDate: '2024-04-20',
    endDate: '2024-05-06',
    name: 'Spring Holidays',
    type: 'break',
    year: 2024,
    termType: 'spring_break',
    educationLevel: 'all',
    isNationalWide: false,
    notes: 'Vacances de printemps Zone C. Based on French Ministry of Education calendar with staggered zone system.'
  },
  {
    country: 'FR',
    region: 'National',
    startDate: '2024-07-06',
    endDate: '2024-09-02',
    name: 'Summer Holidays',
    type: 'break',
    year: 2024,
    termType: 'summer_break',
    educationLevel: 'all',
    isNationalWide: true,
    notes: 'Vacances d\'été - same for all zones. Based on French Ministry of Education calendar.'
  },
  {
    country: 'FR',
    region: 'National',
    startDate: '2024-10-19',
    endDate: '2024-11-04',
    name: 'Autumn Holidays',
    type: 'break',
    year: 2024,
    termType: 'fall_break',
    educationLevel: 'all',
    isNationalWide: true,
    notes: 'Vacances de la Toussaint - same for all zones. Based on French Ministry of Education calendar.'
  },
  {
    country: 'FR',
    region: 'National',
    startDate: '2024-12-21',
    endDate: '2025-01-06',
    name: 'Christmas Holidays',
    type: 'break',
    year: 2024,
    termType: 'winter_break',
    educationLevel: 'all',
    isNationalWide: true,
    notes: 'Vacances de Noël - same for all zones. Based on French Ministry of Education calendar.'
  },

  // ========== FRANCE - ZONE A/B/C - 2025 ==========
  {
    country: 'FR',
    region: 'Zone A',
    startDate: '2025-02-08',
    endDate: '2025-02-24',
    name: 'Winter Holidays',
    type: 'break',
    year: 2025,
    termType: 'winter_break',
    educationLevel: 'all',
    isNationalWide: false,
    notes: 'Vacances d\'hiver Zone A. Based on French Ministry of Education calendar with staggered zone system.'
  },
  {
    country: 'FR',
    region: 'Zone B',
    startDate: '2025-02-22',
    endDate: '2025-03-10',
    name: 'Winter Holidays',
    type: 'break',
    year: 2025,
    termType: 'winter_break',
    educationLevel: 'all',
    isNationalWide: false,
    notes: 'Vacances d\'hiver Zone B. Based on French Ministry of Education calendar with staggered zone system.'
  },
  {
    country: 'FR',
    region: 'Zone C',
    startDate: '2025-02-15',
    endDate: '2025-03-03',
    name: 'Winter Holidays',
    type: 'break',
    year: 2025,
    termType: 'winter_break',
    educationLevel: 'all',
    isNationalWide: false,
    notes: 'Vacances d\'hiver Zone C. Based on French Ministry of Education calendar with staggered zone system.'
  },
  {
    country: 'FR',
    region: 'Zone A',
    startDate: '2025-04-05',
    endDate: '2025-04-22',
    name: 'Spring Holidays',
    type: 'break',
    year: 2025,
    termType: 'spring_break',
    educationLevel: 'all',
    isNationalWide: false,
    notes: 'Vacances de printemps Zone A. Based on French Ministry of Education calendar with staggered zone system.'
  },
  {
    country: 'FR',
    region: 'Zone B',
    startDate: '2025-04-19',
    endDate: '2025-05-05',
    name: 'Spring Holidays',
    type: 'break',
    year: 2025,
    termType: 'spring_break',
    educationLevel: 'all',
    isNationalWide: false,
    notes: 'Vacances de printemps Zone B. Based on French Ministry of Education calendar with staggered zone system.'
  },
  {
    country: 'FR',
    region: 'Zone C',
    startDate: '2025-04-12',
    endDate: '2025-04-28',
    name: 'Spring Holidays',
    type: 'break',
    year: 2025,
    termType: 'spring_break',
    educationLevel: 'all',
    isNationalWide: false,
    notes: 'Vacances de printemps Zone C. Based on French Ministry of Education calendar with staggered zone system.'
  },
  {
    country: 'FR',
    region: 'National',
    startDate: '2025-07-05',
    endDate: '2025-09-01',
    name: 'Summer Holidays',
    type: 'break',
    year: 2025,
    termType: 'summer_break',
    educationLevel: 'all',
    isNationalWide: true,
    notes: 'Vacances d\'été - same for all zones. Based on French Ministry of Education calendar.'
  },
  {
    country: 'FR',
    region: 'National',
    startDate: '2025-10-18',
    endDate: '2025-11-03',
    name: 'Autumn Holidays',
    type: 'break',
    year: 2025,
    termType: 'fall_break',
    educationLevel: 'all',
    isNationalWide: true,
    notes: 'Vacances de la Toussaint - same for all zones. Based on French Ministry of Education calendar.'
  },
  {
    country: 'FR',
    region: 'National',
    startDate: '2025-12-20',
    endDate: '2026-01-05',
    name: 'Christmas Holidays',
    type: 'break',
    year: 2025,
    termType: 'winter_break',
    educationLevel: 'all',
    isNationalWide: true,
    notes: 'Vacances de Noël - same for all zones. Based on French Ministry of Education calendar.'
  },
];

async function populateSchoolHolidays() {
  console.log('🏫 Starting school holiday data population...\n');

  try {
    console.log(`📊 Total records to insert: ${schoolHolidayData.length}`);
    console.log('Countries covered: US (with CA, NY, TX), GB (England), CA (Ontario), AU (NSW), DE (Bavaria), FR (Zones A/B/C)');
    console.log('Years covered: 2024-2025\n');

    const batchSize = 50;
    let inserted = 0;

    for (let i = 0; i < schoolHolidayData.length; i += batchSize) {
      const batch = schoolHolidayData.slice(i, i + batchSize);
      
      await db.insert(schoolHolidays).values(batch);
      inserted += batch.length;
      
      const progress = Math.round((inserted / schoolHolidayData.length) * 100);
      console.log(`📥 Progress: ${progress}% (${inserted}/${schoolHolidayData.length})`);
    }

    console.log('\n✅ School holiday data population completed successfully!');
    console.log(`📊 Total records inserted: ${inserted}`);
    
    const breakdown = schoolHolidayData.reduce((acc, holiday) => {
      const key = `${holiday.country}-${holiday.region}`;
      acc[key] = (acc[key] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    console.log('\n📈 Records by country-region:');
    Object.entries(breakdown).sort().forEach(([region, count]) => {
      console.log(`   ${region}: ${count} records`);
    });

  } catch (error) {
    console.error('❌ Error populating school holiday data:', error);
    throw error;
  }
}

populateSchoolHolidays()
  .then(() => {
    console.log('\n🎉 Script completed successfully!');
    process.exit(0);
  })
  .catch((error) => {
    console.error('\n💥 Script failed:', error);
    process.exit(1);
  });

export { populateSchoolHolidays };
