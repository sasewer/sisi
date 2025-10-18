# Holiday API - Developer Guide

Welcome to the comprehensive developer guide for the Public Holidays & Working Days API. This guide will help you integrate our API into your applications quickly and efficiently.

## Table of Contents

1. [Getting Started](#getting-started)
2. [Code Examples](#code-examples)
3. [Best Practices](#best-practices)
4. [Integration Guide](#integration-guide)
5. [API Reference Summary](#api-reference-summary)

---

## Getting Started

### How to Get an API Key

1. **Sign Up**: Visit the API dashboard and create an account
2. **Choose a Plan**: Select a plan that fits your needs:
   - **Free Plan**: 50 requests/month (perfect for testing)
   - **Basic Plan**: 1,000 requests/month
   - **Pro Plan**: 10,000 requests/month
3. **Generate Key**: Navigate to the "API Keys" section and click "Create New Key"
4. **Save Your Key**: Copy and securely store your API key (you won't be able to see it again)

### Basic Authentication

All API requests require authentication using your API key. Include it in the request headers:

```http
X-API-Key: your_api_key_here
```

**Important Security Notes:**
- Never expose your API key in client-side code
- Use environment variables to store your key
- Rotate your keys regularly
- Use different keys for development and production

### Making Your First Request

Here's a simple example to fetch holidays for the United States in 2024:

```bash
curl -X GET "https://your-replit-url.replit.app/api/holidays?country=US&year=2024" \
  -H "X-API-Key: your_api_key_here" \
  -H "Content-Type: application/json"
```

### Understanding Response Format

Successful responses follow this structure:

```json
{
  "status": "success",
  "data": [
    {
      "id": "us-new-year-2024",
      "date": "2024-01-01",
      "name": "New Year's Day",
      "country": "US",
      "region": null,
      "type": "national",
      "importance": "high",
      "description": "First day of the year",
      "isMovable": false,
      "year": 2024
    }
  ],
  "meta": {
    "country": "US",
    "year": 2024,
    "count": 11,
    "limit": 100,
    "offset": 0
  }
}
```

**Error Response Format:**

```json
{
  "error": "Invalid query parameters",
  "code": "INVALID_PARAMETERS",
  "details": [
    {
      "field": "country",
      "message": "Country code must be 2-3 characters"
    }
  ]
}
```

---

## Code Examples

### JavaScript/Node.js Examples

#### Basic Holiday Fetch

```javascript
// Using fetch (browser or Node.js 18+)
async function getHolidays(country, year) {
  try {
    const response = await fetch(
      `https://your-replit-url.replit.app/api/holidays?country=${country}&year=${year}`,
      {
        method: 'GET',
        headers: {
          'X-API-Key': process.env.HOLIDAY_API_KEY,
          'Content-Type': 'application/json'
        }
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data.data;
  } catch (error) {
    console.error('Error fetching holidays:', error);
    throw error;
  }
}

// Usage
getHolidays('US', 2024)
  .then(holidays => console.log(holidays))
  .catch(error => console.error(error));
```

#### With Axios (Node.js)

```javascript
const axios = require('axios');

const holidayClient = axios.create({
  baseURL: 'https://your-replit-url.replit.app/api',
  headers: {
    'X-API-Key': process.env.HOLIDAY_API_KEY,
    'Content-Type': 'application/json'
  }
});

// Fetch holidays by country and year
async function getHolidays(country, year, options = {}) {
  try {
    const response = await holidayClient.get('/holidays', {
      params: {
        country,
        year,
        ...options
      }
    });
    return response.data;
  } catch (error) {
    if (error.response) {
      console.error('API Error:', error.response.data);
    } else {
      console.error('Network Error:', error.message);
    }
    throw error;
  }
}

// Fetch with region filter
getHolidays('US', 2024, { region: 'CA' });

// Fetch with language translation
getHolidays('FR', 2024, { language: 'en' });
```

#### Filtering by Region/State

```javascript
async function getRegionalHolidays(country, year, region) {
  const response = await fetch(
    `https://your-replit-url.replit.app/api/holidays?country=${country}&year=${year}&region=${region}`,
    {
      headers: {
        'X-API-Key': process.env.HOLIDAY_API_KEY
      }
    }
  );
  
  const data = await response.json();
  return data.data;
}

// Get California-specific holidays
getRegionalHolidays('US', 2024, 'CA');
```

#### Using Translations/Language Parameter

```javascript
async function getHolidaysInLanguage(country, year, language) {
  const params = new URLSearchParams({
    country,
    year: year.toString(),
    language
  });

  const response = await fetch(
    `https://your-replit-url.replit.app/api/holidays?${params}`,
    {
      headers: {
        'X-API-Key': process.env.HOLIDAY_API_KEY
      }
    }
  );
  
  return await response.json();
}

// Get German holidays with English names
getHolidaysInLanguage('DE', 2024, 'en');

// Get French holidays with French names
getHolidaysInLanguage('FR', 2024, 'fr');
```

#### Handling Pagination

```javascript
async function getAllHolidays(country, year) {
  let allHolidays = [];
  let offset = 0;
  const limit = 100;
  let hasMore = true;

  while (hasMore) {
    const response = await fetch(
      `https://your-replit-url.replit.app/api/holidays?country=${country}&year=${year}&limit=${limit}&offset=${offset}`,
      {
        headers: {
          'X-API-Key': process.env.HOLIDAY_API_KEY
        }
      }
    );

    const data = await response.json();
    allHolidays = allHolidays.concat(data.data);
    
    // Check if there are more results
    hasMore = data.data.length === limit;
    offset += limit;
  }

  return allHolidays;
}
```

#### Error Handling

```javascript
async function robustHolidayFetch(country, year) {
  try {
    const response = await fetch(
      `https://your-replit-url.replit.app/api/holidays?country=${country}&year=${year}`,
      {
        headers: {
          'X-API-Key': process.env.HOLIDAY_API_KEY
        }
      }
    );

    // Handle different status codes
    if (response.status === 401) {
      throw new Error('Invalid API key. Please check your credentials.');
    }

    if (response.status === 429) {
      const data = await response.json();
      throw new Error(`Rate limit exceeded. Retry after ${data.retryAfter}`);
    }

    if (response.status === 400) {
      const data = await response.json();
      throw new Error(`Invalid parameters: ${JSON.stringify(data.details)}`);
    }

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error fetching holidays:', error.message);
    
    // Implement retry logic for transient errors
    if (error.message.includes('network') || error.message.includes('timeout')) {
      console.log('Retrying request...');
      // Add exponential backoff retry logic here
    }
    
    throw error;
  }
}
```

### Python Examples

#### Basic Holiday Fetch

```python
import requests
import os

class HolidayAPIClient:
    def __init__(self, api_key):
        self.api_key = api_key
        self.base_url = "https://your-replit-url.replit.app/api"
        self.headers = {
            "X-API-Key": api_key,
            "Content-Type": "application/json"
        }
    
    def get_holidays(self, country, year, **kwargs):
        """
        Fetch holidays for a specific country and year.
        
        Args:
            country (str): ISO country code (e.g., 'US', 'GB')
            year (int): Year to fetch holidays for
            **kwargs: Additional query parameters (region, type, language, etc.)
        
        Returns:
            dict: API response with holiday data
        """
        params = {
            "country": country,
            "year": year,
            **kwargs
        }
        
        response = requests.get(
            f"{self.base_url}/holidays",
            headers=self.headers,
            params=params
        )
        
        response.raise_for_status()
        return response.json()

# Usage
api_key = os.getenv("HOLIDAY_API_KEY")
client = HolidayAPIClient(api_key)

# Fetch US holidays for 2024
holidays = client.get_holidays("US", 2024)
print(holidays["data"])
```

#### Filtering by Region/State

```python
def get_regional_holidays(client, country, year, region):
    """Get holidays for a specific region/state"""
    return client.get_holidays(
        country=country,
        year=year,
        region=region
    )

# Get California-specific holidays
ca_holidays = get_regional_holidays(client, "US", 2024, "CA")

# Get Texas-specific holidays
tx_holidays = get_regional_holidays(client, "US", 2024, "TX")
```

#### Using Translations/Language Parameter

```python
def get_holidays_in_language(client, country, year, language):
    """Get holidays with names in a specific language"""
    return client.get_holidays(
        country=country,
        year=year,
        language=language
    )

# Get German holidays with English names
holidays_en = get_holidays_in_language(client, "DE", 2024, "en")

# Get French holidays with Spanish names
holidays_es = get_holidays_in_language(client, "FR", 2024, "es")
```

#### Handling Pagination

```python
def get_all_holidays(client, country, year):
    """Fetch all holidays with pagination"""
    all_holidays = []
    offset = 0
    limit = 100
    
    while True:
        response = client.get_holidays(
            country=country,
            year=year,
            limit=limit,
            offset=offset
        )
        
        holidays = response["data"]
        all_holidays.extend(holidays)
        
        # Check if there are more results
        if len(holidays) < limit:
            break
        
        offset += limit
    
    return all_holidays
```

#### Error Handling

```python
import time
from requests.exceptions import RequestException

def fetch_holidays_with_retry(client, country, year, max_retries=3):
    """Fetch holidays with retry logic"""
    for attempt in range(max_retries):
        try:
            response = client.get_holidays(country, year)
            return response
        
        except requests.exceptions.HTTPError as e:
            if e.response.status_code == 401:
                raise Exception("Invalid API key")
            elif e.response.status_code == 429:
                # Rate limit exceeded
                retry_after = e.response.json().get("retryAfter", "3600 seconds")
                print(f"Rate limit exceeded. Retry after {retry_after}")
                raise
            elif e.response.status_code == 400:
                # Bad request - don't retry
                error_details = e.response.json()
                raise Exception(f"Invalid parameters: {error_details}")
            else:
                # Server error - retry with backoff
                if attempt < max_retries - 1:
                    wait_time = 2 ** attempt
                    print(f"Request failed. Retrying in {wait_time} seconds...")
                    time.sleep(wait_time)
                else:
                    raise
        
        except RequestException as e:
            if attempt < max_retries - 1:
                wait_time = 2 ** attempt
                print(f"Network error. Retrying in {wait_time} seconds...")
                time.sleep(wait_time)
            else:
                raise

# Usage
try:
    holidays = fetch_holidays_with_retry(client, "US", 2024)
    print(holidays["data"])
except Exception as e:
    print(f"Error: {e}")
```

#### Working Days Calculation

```python
def calculate_working_days(client, start_date, end_date, country, region=None):
    """Calculate working days between two dates"""
    params = {
        "startDate": start_date,
        "endDate": end_date,
        "country": country
    }
    
    if region:
        params["region"] = region
    
    response = requests.get(
        f"{client.base_url}/workingDays",
        headers=client.headers,
        params=params
    )
    
    response.raise_for_status()
    return response.json()

# Calculate working days in Q1 2024
result = calculate_working_days(
    client,
    "2024-01-01",
    "2024-03-31",
    "US"
)
print(f"Working days: {result['data']['workingDays']}")
```

### PHP Examples

#### Basic Holiday Fetch

```php
<?php

class HolidayAPIClient {
    private $apiKey;
    private $baseUrl = 'https://your-replit-url.replit.app/api';
    
    public function __construct($apiKey) {
        $this->apiKey = $apiKey;
    }
    
    public function getHolidays($country, $year, $options = []) {
        $params = array_merge([
            'country' => $country,
            'year' => $year
        ], $options);
        
        $url = $this->baseUrl . '/holidays?' . http_build_query($params);
        
        $ch = curl_init();
        curl_setopt($ch, CURLOPT_URL, $url);
        curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
        curl_setopt($ch, CURLOPT_HTTPHEADER, [
            'X-API-Key: ' . $this->apiKey,
            'Content-Type: application/json'
        ]);
        
        $response = curl_exec($ch);
        $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
        
        if (curl_errno($ch)) {
            throw new Exception('cURL Error: ' . curl_error($ch));
        }
        
        curl_close($ch);
        
        if ($httpCode !== 200) {
            throw new Exception('HTTP Error: ' . $httpCode);
        }
        
        return json_decode($response, true);
    }
}

// Usage
$apiKey = getenv('HOLIDAY_API_KEY');
$client = new HolidayAPIClient($apiKey);

try {
    $holidays = $client->getHolidays('US', 2024);
    print_r($holidays['data']);
} catch (Exception $e) {
    echo 'Error: ' . $e->getMessage();
}
?>
```

#### Filtering by Region and Type

```php
<?php
// Get regional holidays
$regionalHolidays = $client->getHolidays('US', 2024, [
    'region' => 'CA'
]);

// Get only national holidays
$nationalHolidays = $client->getHolidays('US', 2024, [
    'type' => 'national'
]);

// Get religious holidays in a specific language
$religiousHolidays = $client->getHolidays('US', 2024, [
    'type' => 'religious',
    'language' => 'es'
]);
?>
```

#### Error Handling

```php
<?php
public function getHolidaysWithErrorHandling($country, $year) {
    try {
        $ch = curl_init();
        $url = $this->baseUrl . '/holidays?country=' . $country . '&year=' . $year;
        
        curl_setopt($ch, CURLOPT_URL, $url);
        curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
        curl_setopt($ch, CURLOPT_HTTPHEADER, [
            'X-API-Key: ' . $this->apiKey,
            'Content-Type: application/json'
        ]);
        
        $response = curl_exec($ch);
        $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
        curl_close($ch);
        
        // Handle different HTTP status codes
        switch ($httpCode) {
            case 200:
                return json_decode($response, true);
            case 401:
                throw new Exception('Invalid API key');
            case 429:
                $data = json_decode($response, true);
                throw new Exception('Rate limit exceeded. Retry after: ' . 
                    $data['retryAfter']);
            case 400:
                $data = json_decode($response, true);
                throw new Exception('Invalid parameters: ' . 
                    json_encode($data['details']));
            default:
                throw new Exception('HTTP Error: ' . $httpCode);
        }
    } catch (Exception $e) {
        error_log('Holiday API Error: ' . $e->getMessage());
        throw $e;
    }
}
?>
```

#### Working Days Calculation

```php
<?php
public function calculateWorkingDays($startDate, $endDate, $country, $region = null) {
    $params = [
        'startDate' => $startDate,
        'endDate' => $endDate,
        'country' => $country
    ];
    
    if ($region) {
        $params['region'] = $region;
    }
    
    $url = $this->baseUrl . '/workingDays?' . http_build_query($params);
    
    $ch = curl_init();
    curl_setopt($ch, CURLOPT_URL, $url);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_HTTPHEADER, [
        'X-API-Key: ' . $this->apiKey,
        'Content-Type: application/json'
    ]);
    
    $response = curl_exec($ch);
    curl_close($ch);
    
    return json_decode($response, true);
}

// Usage
$result = $client->calculateWorkingDays('2024-01-01', '2024-12-31', 'US');
echo 'Working days: ' . $result['data']['workingDays'];
?>
```

### cURL Examples

#### Basic Holiday Fetch

```bash
# Fetch US holidays for 2024
curl -X GET "https://your-replit-url.replit.app/api/holidays?country=US&year=2024" \
  -H "X-API-Key: your_api_key_here" \
  -H "Content-Type: application/json"
```

#### Filtering by Region/State

```bash
# Get California-specific holidays
curl -X GET "https://your-replit-url.replit.app/api/holidays?country=US&year=2024&region=CA" \
  -H "X-API-Key: your_api_key_here"

# Get Texas-specific holidays
curl -X GET "https://your-replit-url.replit.app/api/holidays?country=US&year=2024&region=TX" \
  -H "X-API-Key: your_api_key_here"
```

#### Using Language Parameter

```bash
# Get German holidays with English names
curl -X GET "https://your-replit-url.replit.app/api/holidays?country=DE&year=2024&language=en" \
  -H "X-API-Key: your_api_key_here"

# Get French holidays with Spanish names
curl -X GET "https://your-replit-url.replit.app/api/holidays?country=FR&year=2024&language=es" \
  -H "X-API-Key: your_api_key_here"
```

#### Filtering by Type and Importance

```bash
# Get only national holidays
curl -X GET "https://your-replit-url.replit.app/api/holidays?country=US&year=2024&type=national" \
  -H "X-API-Key: your_api_key_here"

# Get high importance holidays
curl -X GET "https://your-replit-url.replit.app/api/holidays?country=US&year=2024&importance=high" \
  -H "X-API-Key: your_api_key_here"
```

#### Pagination

```bash
# Get first 50 holidays
curl -X GET "https://your-replit-url.replit.app/api/holidays?country=US&year=2024&limit=50&offset=0" \
  -H "X-API-Key: your_api_key_here"

# Get next 50 holidays
curl -X GET "https://your-replit-url.replit.app/api/holidays?country=US&year=2024&limit=50&offset=50" \
  -H "X-API-Key: your_api_key_here"
```

#### Working Days Calculation

```bash
# Calculate working days between dates
curl -X GET "https://your-replit-url.replit.app/api/workingDays?startDate=2024-01-01&endDate=2024-12-31&country=US" \
  -H "X-API-Key: your_api_key_here"
```

#### CSV Format

```bash
# Get holidays in CSV format
curl -X GET "https://your-replit-url.replit.app/api/holidays?country=US&year=2024&format=csv" \
  -H "X-API-Key: your_api_key_here" \
  -o holidays_2024.csv
```

#### iCal Format

```bash
# Get holidays in iCal format
curl -X GET "https://your-replit-url.replit.app/api/holidays?country=US&year=2024&format=ics" \
  -H "X-API-Key: your_api_key_here" \
  -o holidays_2024.ics
```

---

## Best Practices

### Rate Limiting Recommendations

**Understanding Rate Limits:**
- Free Plan: 50 requests/month
- Basic Plan: 1,000 requests/month
- Pro Plan: 10,000 requests/month

**Best Practices:**

1. **Implement Request Throttling**
   ```javascript
   class RateLimiter {
     constructor(requestsPerSecond) {
       this.requestsPerSecond = requestsPerSecond;
       this.lastRequestTime = 0;
     }
     
     async throttle() {
       const now = Date.now();
       const timeSinceLastRequest = now - this.lastRequestTime;
       const minInterval = 1000 / this.requestsPerSecond;
       
       if (timeSinceLastRequest < minInterval) {
         await new Promise(resolve => 
           setTimeout(resolve, minInterval - timeSinceLastRequest)
         );
       }
       
       this.lastRequestTime = Date.now();
     }
   }
   
   // Usage: 1 request per second
   const limiter = new RateLimiter(1);
   await limiter.throttle();
   ```

2. **Monitor Your Usage**
   ```javascript
   // Track API calls
   let apiCallCount = 0;
   const maxCallsPerMonth = 1000; // For Basic plan
   
   function trackAPICall() {
     apiCallCount++;
     const remaining = maxCallsPerMonth - apiCallCount;
     console.log(`API calls remaining: ${remaining}`);
     
     if (remaining < 100) {
       console.warn('Approaching rate limit!');
     }
   }
   ```

3. **Handle 429 Responses Gracefully**
   ```javascript
   async function apiCallWithRateLimitHandling(url) {
     try {
       const response = await fetch(url, { headers: { 'X-API-Key': apiKey } });
       
       if (response.status === 429) {
         const data = await response.json();
         const retryAfter = parseInt(data.retryAfter) || 3600;
         console.log(`Rate limited. Retrying after ${retryAfter} seconds`);
         
         // Wait and retry
         await new Promise(resolve => setTimeout(resolve, retryAfter * 1000));
         return apiCallWithRateLimitHandling(url);
       }
       
       return response.json();
     } catch (error) {
       console.error('API call failed:', error);
       throw error;
     }
   }
   ```

### Caching Strategies

Holiday data changes infrequently, making it ideal for caching.

**1. Client-Side Caching (Browser)**

```javascript
class HolidayCache {
  constructor(ttl = 86400000) { // 24 hours default
    this.cache = new Map();
    this.ttl = ttl;
  }
  
  generateKey(country, year, options = {}) {
    return `${country}_${year}_${JSON.stringify(options)}`;
  }
  
  get(country, year, options) {
    const key = this.generateKey(country, year, options);
    const cached = this.cache.get(key);
    
    if (!cached) return null;
    
    const isExpired = Date.now() - cached.timestamp > this.ttl;
    if (isExpired) {
      this.cache.delete(key);
      return null;
    }
    
    return cached.data;
  }
  
  set(country, year, options, data) {
    const key = this.generateKey(country, year, options);
    this.cache.set(key, {
      data,
      timestamp: Date.now()
    });
  }
}

// Usage
const cache = new HolidayCache();

async function getCachedHolidays(country, year) {
  // Check cache first
  const cached = cache.get(country, year);
  if (cached) {
    console.log('Cache hit!');
    return cached;
  }
  
  // Fetch from API
  const data = await fetchHolidays(country, year);
  
  // Store in cache
  cache.set(country, year, {}, data);
  
  return data;
}
```

**2. LocalStorage Caching**

```javascript
function getCachedHolidaysFromLocalStorage(country, year) {
  const key = `holidays_${country}_${year}`;
  const cached = localStorage.getItem(key);
  
  if (!cached) return null;
  
  const { data, timestamp } = JSON.parse(cached);
  const age = Date.now() - timestamp;
  const maxAge = 7 * 24 * 60 * 60 * 1000; // 7 days
  
  if (age > maxAge) {
    localStorage.removeItem(key);
    return null;
  }
  
  return data;
}

function setCachedHolidaysInLocalStorage(country, year, data) {
  const key = `holidays_${country}_${year}`;
  localStorage.setItem(key, JSON.stringify({
    data,
    timestamp: Date.now()
  }));
}
```

**3. Server-Side Caching (Node.js with Redis)**

```javascript
const redis = require('redis');
const client = redis.createClient();

async function getCachedHolidays(country, year) {
  const key = `holidays:${country}:${year}`;
  
  // Try to get from cache
  const cached = await client.get(key);
  if (cached) {
    return JSON.parse(cached);
  }
  
  // Fetch from API
  const data = await fetchHolidaysFromAPI(country, year);
  
  // Cache for 7 days
  await client.setEx(key, 7 * 24 * 60 * 60, JSON.stringify(data));
  
  return data;
}
```

**4. HTTP Cache Headers**

```javascript
// Set up caching middleware in Express
app.get('/api/cached-holidays', async (req, res) => {
  const { country, year } = req.query;
  
  // Set cache headers
  res.set({
    'Cache-Control': 'public, max-age=604800', // 7 days
    'ETag': `W/"${country}-${year}"`
  });
  
  const holidays = await getHolidays(country, year);
  res.json(holidays);
});
```

### Error Handling Patterns

**1. Comprehensive Error Handler**

```javascript
class APIError extends Error {
  constructor(message, code, statusCode, details) {
    super(message);
    this.code = code;
    this.statusCode = statusCode;
    this.details = details;
  }
}

async function handleAPIResponse(response) {
  if (response.ok) {
    return await response.json();
  }
  
  const errorData = await response.json();
  
  switch (response.status) {
    case 400:
      throw new APIError(
        'Invalid request parameters',
        'INVALID_PARAMETERS',
        400,
        errorData.details
      );
    case 401:
      throw new APIError(
        'Invalid or missing API key',
        'UNAUTHORIZED',
        401,
        null
      );
    case 429:
      throw new APIError(
        'Rate limit exceeded',
        'RATE_LIMIT_EXCEEDED',
        429,
        { retryAfter: errorData.retryAfter }
      );
    case 500:
      throw new APIError(
        'Internal server error',
        'INTERNAL_ERROR',
        500,
        null
      );
    default:
      throw new APIError(
        'Unknown error',
        'UNKNOWN_ERROR',
        response.status,
        errorData
      );
  }
}

// Usage
try {
  const response = await fetch(url, options);
  const data = await handleAPIResponse(response);
  console.log(data);
} catch (error) {
  if (error instanceof APIError) {
    console.error(`API Error [${error.code}]:`, error.message);
    if (error.details) {
      console.error('Details:', error.details);
    }
  } else {
    console.error('Unexpected error:', error);
  }
}
```

**2. Retry Logic with Exponential Backoff**

```javascript
async function fetchWithRetry(url, options, maxRetries = 3) {
  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      const response = await fetch(url, options);
      
      // Don't retry client errors (except 429)
      if (response.status >= 400 && response.status < 500 && response.status !== 429) {
        return await handleAPIResponse(response);
      }
      
      // Retry server errors and rate limits
      if (response.status >= 500 || response.status === 429) {
        if (attempt === maxRetries - 1) {
          return await handleAPIResponse(response);
        }
        
        const waitTime = Math.min(1000 * Math.pow(2, attempt), 10000);
        console.log(`Attempt ${attempt + 1} failed. Retrying in ${waitTime}ms...`);
        await new Promise(resolve => setTimeout(resolve, waitTime));
        continue;
      }
      
      return await handleAPIResponse(response);
    } catch (error) {
      if (attempt === maxRetries - 1) {
        throw error;
      }
      
      const waitTime = Math.min(1000 * Math.pow(2, attempt), 10000);
      console.log(`Network error. Retrying in ${waitTime}ms...`);
      await new Promise(resolve => setTimeout(resolve, waitTime));
    }
  }
}
```

### Optimal Query Patterns

**1. Batch Requests Efficiently**

```javascript
// Bad: Multiple sequential requests
async function getHolidaysForMultipleYears(country, years) {
  const results = [];
  for (const year of years) {
    const data = await getHolidays(country, year); // Sequential!
    results.push(data);
  }
  return results;
}

// Good: Parallel requests
async function getHolidaysForMultipleYearsOptimized(country, years) {
  const promises = years.map(year => getHolidays(country, year));
  return await Promise.all(promises);
}
```

**2. Use Appropriate Filters**

```javascript
// Bad: Fetch all and filter client-side
const allHolidays = await getHolidays('US', 2024);
const nationalHolidays = allHolidays.data.filter(h => h.type === 'national');

// Good: Filter server-side
const nationalHolidays = await getHolidays('US', 2024, { type: 'national' });
```

**3. Request Only What You Need**

```javascript
// Use pagination when you don't need all results
const recentHolidays = await getHolidays('US', 2024, { 
  limit: 10,
  offset: 0
});

// Use search when looking for specific holidays
const christmasHolidays = await getHolidays('US', 2024, {
  search: 'Christmas'
});
```

### Security Best Practices

**1. Protect Your API Key**

```javascript
// Bad: API key in client-side code
const apiKey = 'sk_live_abc123xyz'; // DON'T DO THIS!

// Good: Use environment variables (server-side)
const apiKey = process.env.HOLIDAY_API_KEY;

// Good: Proxy through your backend
// Frontend:
const holidays = await fetch('/api/holidays?country=US&year=2024');

// Backend:
app.get('/api/holidays', async (req, res) => {
  const response = await fetch(
    `https://holidays-api.dev/api/holidays?${new URLSearchParams(req.query)}`,
    {
      headers: {
        'X-API-Key': process.env.HOLIDAY_API_KEY
      }
    }
  );
  res.json(await response.json());
});
```

**2. Validate User Input**

```javascript
function validateHolidayRequest(country, year) {
  // Validate country code
  if (!/^[A-Z]{2,3}$/.test(country)) {
    throw new Error('Invalid country code format');
  }
  
  // Validate year
  const yearNum = parseInt(year);
  if (isNaN(yearNum) || yearNum < 1900 || yearNum > 2100) {
    throw new Error('Year must be between 1900 and 2100');
  }
  
  return { country, year: yearNum };
}
```

**3. Implement Rate Limiting on Your Backend**

```javascript
const rateLimit = require('express-rate-limit');

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP'
});

app.use('/api/', apiLimiter);
```

**4. Use HTTPS Only**

```javascript
// Ensure all API calls use HTTPS
const API_BASE_URL = 'https://your-replit-url.replit.app/api'; // Not http://

// Redirect HTTP to HTTPS (Express)
app.use((req, res, next) => {
  if (req.header('x-forwarded-proto') !== 'https') {
    res.redirect(`https://${req.header('host')}${req.url}`);
  } else {
    next();
  }
});
```

---

## Integration Guide

### React Integration

**1. Create a Holiday Hook**

```javascript
// hooks/useHolidays.js
import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';

const API_BASE_URL = '/api'; // Proxied through your backend

export function useHolidays(country, year, options = {}) {
  return useQuery({
    queryKey: ['holidays', country, year, options],
    queryFn: async () => {
      const params = new URLSearchParams({
        country,
        year: year.toString(),
        ...options
      });
      
      const response = await fetch(`${API_BASE_URL}/holidays?${params}`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch holidays');
      }
      
      return response.json();
    },
    enabled: !!country && !!year,
    staleTime: 24 * 60 * 60 * 1000, // 24 hours
    cacheTime: 7 * 24 * 60 * 60 * 1000, // 7 days
  });
}

export function useWorkingDays(startDate, endDate, country) {
  return useQuery({
    queryKey: ['workingDays', startDate, endDate, country],
    queryFn: async () => {
      const params = new URLSearchParams({ startDate, endDate, country });
      const response = await fetch(`${API_BASE_URL}/workingDays?${params}`);
      
      if (!response.ok) {
        throw new Error('Failed to calculate working days');
      }
      
      return response.json();
    },
    enabled: !!startDate && !!endDate && !!country,
  });
}
```

**2. Use in Components**

```javascript
// components/HolidayList.jsx
import { useHolidays } from '../hooks/useHolidays';
import { useState } from 'react';

function HolidayList() {
  const [country, setCountry] = useState('US');
  const [year, setYear] = useState(2024);
  
  const { data, isLoading, error } = useHolidays(country, year);
  
  if (isLoading) return <div>Loading holidays...</div>;
  if (error) return <div>Error: {error.message}</div>;
  
  return (
    <div>
      <h2>Holidays in {country} for {year}</h2>
      <ul>
        {data.data.map(holiday => (
          <li key={holiday.id}>
            <strong>{holiday.name}</strong> - {holiday.date}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default HolidayList;
```

**3. With Context for Global Access**

```javascript
// context/HolidayContext.jsx
import { createContext, useContext, useState } from 'react';
import { useHolidays } from '../hooks/useHolidays';

const HolidayContext = createContext();

export function HolidayProvider({ children }) {
  const [country, setCountry] = useState('US');
  const [year, setYear] = useState(new Date().getFullYear());
  
  const holidaysQuery = useHolidays(country, year);
  
  return (
    <HolidayContext.Provider value={{
      country,
      year,
      setCountry,
      setYear,
      holidays: holidaysQuery.data?.data || [],
      isLoading: holidaysQuery.isLoading,
      error: holidaysQuery.error
    }}>
      {children}
    </HolidayContext.Provider>
  );
}

export function useHolidayContext() {
  return useContext(HolidayContext);
}
```

### Vue Integration

**1. Create a Composable**

```javascript
// composables/useHolidays.js
import { ref, computed, watch } from 'vue';

export function useHolidays(country, year) {
  const holidays = ref([]);
  const loading = ref(false);
  const error = ref(null);
  
  const fetchHolidays = async () => {
    if (!country.value || !year.value) return;
    
    loading.value = true;
    error.value = null;
    
    try {
      const params = new URLSearchParams({
        country: country.value,
        year: year.value
      });
      
      const response = await fetch(`/api/holidays?${params}`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch holidays');
      }
      
      const data = await response.json();
      holidays.value = data.data;
    } catch (err) {
      error.value = err.message;
    } finally {
      loading.value = false;
    }
  };
  
  watch([country, year], fetchHolidays, { immediate: true });
  
  return {
    holidays,
    loading,
    error,
    refetch: fetchHolidays
  };
}
```

**2. Use in Components**

```vue
<!-- components/HolidayList.vue -->
<template>
  <div>
    <h2>Holidays in {{ country }} for {{ year }}</h2>
    
    <div v-if="loading">Loading holidays...</div>
    <div v-else-if="error">Error: {{ error }}</div>
    <ul v-else>
      <li v-for="holiday in holidays" :key="holiday.id">
        <strong>{{ holiday.name }}</strong> - {{ holiday.date }}
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useHolidays } from '../composables/useHolidays';

const country = ref('US');
const year = ref(2024);

const { holidays, loading, error } = useHolidays(country, year);
</script>
```

### Angular Integration

**1. Create a Service**

```typescript
// services/holiday.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

interface Holiday {
  id: string;
  date: string;
  name: string;
  country: string;
  type: string;
}

interface HolidayResponse {
  status: string;
  data: Holiday[];
  meta: any;
}

@Injectable({
  providedIn: 'root'
})
export class HolidayService {
  private apiUrl = '/api';
  
  constructor(private http: HttpClient) {}
  
  getHolidays(country: string, year: number, options: any = {}): Observable<Holiday[]> {
    let params = new HttpParams()
      .set('country', country)
      .set('year', year.toString());
    
    Object.keys(options).forEach(key => {
      params = params.set(key, options[key]);
    });
    
    return this.http.get<HolidayResponse>(`${this.apiUrl}/holidays`, { params })
      .pipe(map(response => response.data));
  }
  
  calculateWorkingDays(startDate: string, endDate: string, country: string): Observable<number> {
    const params = new HttpParams()
      .set('startDate', startDate)
      .set('endDate', endDate)
      .set('country', country);
    
    return this.http.get<any>(`${this.apiUrl}/workingDays`, { params })
      .pipe(map(response => response.data.workingDays));
  }
}
```

**2. Use in Components**

```typescript
// components/holiday-list.component.ts
import { Component, OnInit } from '@angular/core';
import { HolidayService } from '../services/holiday.service';

@Component({
  selector: 'app-holiday-list',
  template: `
    <div>
      <h2>Holidays in {{ country }} for {{ year }}</h2>
      
      <div *ngIf="loading">Loading holidays...</div>
      <div *ngIf="error">Error: {{ error }}</div>
      <ul *ngIf="!loading && !error">
        <li *ngFor="let holiday of holidays">
          <strong>{{ holiday.name }}</strong> - {{ holiday.date }}
        </li>
      </ul>
    </div>
  `
})
export class HolidayListComponent implements OnInit {
  country = 'US';
  year = 2024;
  holidays: any[] = [];
  loading = false;
  error: string | null = null;
  
  constructor(private holidayService: HolidayService) {}
  
  ngOnInit() {
    this.loadHolidays();
  }
  
  loadHolidays() {
    this.loading = true;
    this.error = null;
    
    this.holidayService.getHolidays(this.country, this.year)
      .subscribe({
        next: (holidays) => {
          this.holidays = holidays;
          this.loading = false;
        },
        error: (err) => {
          this.error = err.message;
          this.loading = false;
        }
      });
  }
}
```

### Django Integration

**1. Create a Service Class**

```python
# services/holiday_service.py
import requests
from django.conf import settings
from django.core.cache import cache

class HolidayAPIService:
    BASE_URL = "https://your-replit-url.replit.app/api"
    
    def __init__(self):
        self.api_key = settings.HOLIDAY_API_KEY
        self.headers = {
            "X-API-Key": self.api_key,
            "Content-Type": "application/json"
        }
    
    def get_holidays(self, country, year, **kwargs):
        """Fetch holidays with caching"""
        cache_key = f"holidays_{country}_{year}"
        cached_data = cache.get(cache_key)
        
        if cached_data:
            return cached_data
        
        params = {"country": country, "year": year, **kwargs}
        response = requests.get(
            f"{self.BASE_URL}/holidays",
            headers=self.headers,
            params=params
        )
        
        response.raise_for_status()
        data = response.json()
        
        # Cache for 7 days
        cache.set(cache_key, data, 60 * 60 * 24 * 7)
        
        return data
    
    def calculate_working_days(self, start_date, end_date, country):
        """Calculate working days between dates"""
        params = {
            "startDate": start_date,
            "endDate": end_date,
            "country": country
        }
        
        response = requests.get(
            f"{self.BASE_URL}/workingDays",
            headers=self.headers,
            params=params
        )
        
        response.raise_for_status()
        return response.json()
```

**2. Use in Views**

```python
# views.py
from django.shortcuts import render
from django.http import JsonResponse
from .services.holiday_service import HolidayAPIService

def holiday_list(request):
    country = request.GET.get('country', 'US')
    year = request.GET.get('year', 2024)
    
    service = HolidayAPIService()
    
    try:
        holidays = service.get_holidays(country, year)
        return JsonResponse(holidays)
    except Exception as e:
        return JsonResponse({'error': str(e)}, status=500)

def working_days(request):
    start_date = request.GET.get('start_date')
    end_date = request.GET.get('end_date')
    country = request.GET.get('country')
    
    service = HolidayAPIService()
    
    try:
        result = service.calculate_working_days(start_date, end_date, country)
        return JsonResponse(result)
    except Exception as e:
        return JsonResponse({'error': str(e)}, status=500)
```

### Laravel Integration

**1. Create a Service**

```php
<?php
// app/Services/HolidayService.php
namespace App\Services;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Cache;

class HolidayService
{
    protected $baseUrl = 'https://your-replit-url.replit.app/api';
    protected $apiKey;
    
    public function __construct()
    {
        $this->apiKey = config('services.holiday.api_key');
    }
    
    public function getHolidays($country, $year, $options = [])
    {
        $cacheKey = "holidays_{$country}_{$year}";
        
        return Cache::remember($cacheKey, now()->addDays(7), function () use ($country, $year, $options) {
            $params = array_merge([
                'country' => $country,
                'year' => $year
            ], $options);
            
            $response = Http::withHeaders([
                'X-API-Key' => $this->apiKey,
                'Content-Type' => 'application/json'
            ])->get("{$this->baseUrl}/holidays", $params);
            
            return $response->json();
        });
    }
    
    public function calculateWorkingDays($startDate, $endDate, $country)
    {
        $response = Http::withHeaders([
            'X-API-Key' => $this->apiKey
        ])->get("{$this->baseUrl}/workingDays", [
            'startDate' => $startDate,
            'endDate' => $endDate,
            'country' => $country
        ]);
        
        return $response->json();
    }
}
```

**2. Use in Controllers**

```php
<?php
// app/Http/Controllers/HolidayController.php
namespace App\Http\Controllers;

use App\Services\HolidayService;
use Illuminate\Http\Request;

class HolidayController extends Controller
{
    protected $holidayService;
    
    public function __construct(HolidayService $holidayService)
    {
        $this->holidayService = $holidayService;
    }
    
    public function index(Request $request)
    {
        $country = $request->get('country', 'US');
        $year = $request->get('year', 2024);
        
        try {
            $holidays = $this->holidayService->getHolidays($country, $year);
            return response()->json($holidays);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }
    
    public function workingDays(Request $request)
    {
        $validated = $request->validate([
            'start_date' => 'required|date',
            'end_date' => 'required|date',
            'country' => 'required|string|size:2'
        ]);
        
        try {
            $result = $this->holidayService->calculateWorkingDays(
                $validated['start_date'],
                $validated['end_date'],
                $validated['country']
            );
            
            return response()->json($result);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }
}
```

### Webhook Setup for Holiday Notifications

**1. Subscribe to Webhooks**

```javascript
// Subscribe to holiday update notifications
async function subscribeToWebhooks(webhookUrl) {
  const response = await fetch('https://your-replit-url.replit.app/api/subscribeWebhook', {
    method: 'POST',
    headers: {
      'X-API-Key': process.env.HOLIDAY_API_KEY,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      url: webhookUrl,
      events: ['holidayUpdate', 'scheduleChange']
    })
  });
  
  return await response.json();
}

// Subscribe
subscribeToWebhooks('https://your-app.com/webhooks/holidays');
```

**2. Handle Webhook Events (Express)**

```javascript
const express = require('express');
const app = express();

app.post('/webhooks/holidays', express.json(), (req, res) => {
  const { event, data } = req.body;
  
  switch (event) {
    case 'holidayUpdate':
      console.log('Holiday updated:', data);
      // Invalidate cache
      cache.delete(`holidays_${data.country}_${data.year}`);
      // Notify users
      notifyUsers(data);
      break;
      
    case 'scheduleChange':
      console.log('Schedule changed:', data);
      // Update your database
      updateHolidaySchedule(data);
      break;
      
    default:
      console.log('Unknown event:', event);
  }
  
  res.status(200).json({ received: true });
});
```

### Custom Calendar Creation

```javascript
async function createCustomCalendar(calendarName, customHolidays) {
  const promises = customHolidays.map(holiday =>
    fetch('https://your-replit-url.replit.app/api/customCalendar/addHoliday', {
      method: 'POST',
      headers: {
        'X-API-Key': process.env.HOLIDAY_API_KEY,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        calendarName,
        date: holiday.date,
        name: holiday.name,
        type: 'company',
        description: holiday.description
      })
    })
  );
  
  const results = await Promise.all(promises);
  return results;
}

// Create a company calendar
const companyHolidays = [
  { date: '2024-07-15', name: 'Company Founding Day', description: 'Annual celebration' },
  { date: '2024-12-24', name: 'Extra Holiday', description: 'Company-wide day off' }
];

createCustomCalendar('Acme Corp 2024', companyHolidays);
```

### Working Days Calculation

```javascript
// Calculate working days for project planning
async function calculateProjectDuration(projectStart, projectEnd, country) {
  const response = await fetch(
    `https://your-replit-url.replit.app/api/workingDays?` +
    `startDate=${projectStart}&endDate=${projectEnd}&country=${country}`,
    {
      headers: {
        'X-API-Key': process.env.HOLIDAY_API_KEY
      }
    }
  );
  
  const data = await response.json();
  return data.data.workingDays;
}

// Calculate delivery date (add working days)
async function calculateDeliveryDate(startDate, workingDaysToAdd, country) {
  // This requires iterating and checking each day
  let currentDate = new Date(startDate);
  let addedDays = 0;
  
  while (addedDays < workingDaysToAdd) {
    currentDate.setDate(currentDate.getDate() + 1);
    
    // Check if this is a working day
    const isWorkingDay = await checkIfWorkingDay(
      currentDate.toISOString().split('T')[0],
      country
    );
    
    if (isWorkingDay) {
      addedDays++;
    }
  }
  
  return currentDate.toISOString().split('T')[0];
}
```

---

## API Reference Summary

### Quick Reference for All Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/holidays` | GET | Fetch holidays by country and year |
| `/workingDays` | GET | Calculate working days between dates |
| `/holidayConflicts` | GET | Find holiday conflicts across countries |
| `/customCalendar/addHoliday` | POST | Add custom holiday to calendar |
| `/subscribeWebhook` | POST | Subscribe to webhook notifications |
| `/sandbox/holidays` | GET | Get sample data (no auth required) |
| `/getAnalytics` | GET | Get API usage analytics |

### Parameter Descriptions

#### `/holidays` Endpoint

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `country` | string | Yes | ISO 3166-1 Alpha-2 country code | `US`, `GB`, `DE` |
| `year` | integer | Yes | Year (1900-2100) | `2024` |
| `region` | string | No | State/province code | `CA`, `TX` |
| `type` | string | No | Holiday type | `national`, `regional`, `religious`, `observance` |
| `format` | string | No | Response format | `json`, `csv`, `ics` |
| `language` | string | No | Language code (ISO 639-1) | `en`, `es`, `fr` |
| `importance` | string | No | Holiday importance | `low`, `medium`, `high` |
| `limit` | integer | No | Max results (1-1000) | `100` |
| `offset` | integer | No | Pagination offset | `0` |
| `includeMovable` | boolean | No | Include movable holidays | `true` |
| `search` | string | No | Search holiday names | `Christmas` |

#### `/workingDays` Endpoint

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `startDate` | string | Yes | Start date (YYYY-MM-DD) | `2024-01-01` |
| `endDate` | string | Yes | End date (YYYY-MM-DD) | `2024-12-31` |
| `country` | string | Yes | ISO country code | `US` |
| `region` | string | No | State/province code | `CA` |
| `weekend` | string | No | Custom weekend days | `Saturday,Sunday` |
| `includePartial` | string | No | Include partial days | `true`, `false` |
| `customCalendarId` | string | No | Custom calendar ID | `company-2024` |

### Response Schemas

#### Holiday Object

```json
{
  "id": "string",
  "date": "2024-01-01",
  "name": "string",
  "country": "US",
  "region": "string | null",
  "type": "national | regional | religious | observance",
  "importance": "low | medium | high",
  "description": "string | null",
  "isMovable": false,
  "year": 2024
}
```

#### Working Days Response

```json
{
  "status": "success",
  "data": {
    "workingDays": 251,
    "startDate": "2024-01-01",
    "endDate": "2024-12-31",
    "country": "US"
  }
}
```

### Common Error Codes

| Code | HTTP Status | Description | Solution |
|------|-------------|-------------|----------|
| `MISSING_API_KEY` | 401 | API key not provided | Add `X-API-Key` header |
| `INVALID_API_KEY` | 401 | Invalid API key | Check your API key |
| `API_KEY_RATE_LIMIT_EXCEEDED` | 429 | Rate limit exceeded | Wait or upgrade plan |
| `INVALID_PARAMETERS` | 400 | Invalid query parameters | Check parameter format |
| `COUNTRY_NOT_FOUND` | 404 | Country not supported | Use valid country code |
| `INTERNAL_ERROR` | 500 | Server error | Retry with backoff |

---

## Support and Resources

### Getting Help

- **Documentation**: This guide and the OpenAPI specification
- **Email Support**: support@holidays-api.dev
- **GitHub Issues**: Report bugs and request features
- **Community Forum**: Discuss with other developers

### Useful Links

- **API Dashboard**: Manage keys and view analytics
- **Status Page**: Check API uptime and incidents
- **Changelog**: Stay updated with new features
- **Rate Limits**: Monitor your usage

### Best Practices Checklist

- [ ] Store API keys securely in environment variables
- [ ] Implement caching for holiday data
- [ ] Handle rate limits gracefully
- [ ] Use appropriate error handling
- [ ] Monitor your API usage
- [ ] Cache responses for at least 24 hours
- [ ] Implement retry logic with exponential backoff
- [ ] Validate user input before making requests
- [ ] Use HTTPS for all requests
- [ ] Subscribe to webhooks for updates

---

## Appendix

### Supported Countries

The API supports 200+ countries. Common country codes:

- `US` - United States
- `GB` - United Kingdom
- `CA` - Canada
- `DE` - Germany
- `FR` - France
- `ES` - Spain
- `IT` - Italy
- `JP` - Japan
- `AU` - Australia
- `IN` - India

### Supported Languages

Holiday names can be translated to:

- `en` - English
- `es` - Spanish
- `fr` - French
- `de` - German
- `it` - Italian
- `pt` - Portuguese
- `ja` - Japanese
- `zh` - Chinese
- `ar` - Arabic

### Date Formats

All dates use ISO 8601 format: `YYYY-MM-DD`

Examples:
- `2024-01-01` - January 1, 2024
- `2024-12-25` - December 25, 2024

---

**Last Updated**: October 2025  
**API Version**: 1.0.0

For the latest updates and changes, visit our changelog or API documentation portal.
