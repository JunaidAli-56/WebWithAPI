
NEWSAPI_KEY = "63231febbb744d1bb5fe2e241818e541";
ALPHAVANTAGE_KEY = "74VI00WZO0JNXLNV";
OPENWEATHER_KEY = "c0acd785b93c75fd6e766439dff80734";

// Configuration for Aberdeen Energy Hub

// Real FREE APIs Configuration - No keys required
const CONFIG = {
    APIs: {
        // Free News API (no key required)
        NEWS: {
            URL: 'https://newsdata.io/api/1/news',
            // Using a public demo key
            KEY: 'pub_3851318e6cfa1f6252b5d3b2d4f1e4dbf0e79',
            PARAMS: {
                q: 'energy OR oil OR gas OR renewable',
                language: 'en',
                category: 'business,technology'
            }
        },
        
        // Free Crypto API as energy market proxy (no key)
        MARKET: {
            URL: 'https://api.coingecko.com/api/v3/simple/price',
            PARAMS: {
                ids: 'bitcoin,ethereum,binancecoin,ripple',
                vs_currencies: 'usd',
                include_24hr_change: 'true'
            }
        },
        
        // Free Weather API (using open data)
        WEATHER: {
            URL: 'https://api.open-meteo.com/v1/forecast',
            PARAMS: {
                latitude: 57.1497,
                longitude: -2.0943,
                current_weather: true,
                timezone: 'Europe/London'
            }
        },
        
        // Free Facts API for energy stats
        FACTS: {
            URL: 'https://uselessfacts.jsph.pl/api/v2/facts/random',
            LIMIT: 3
        }
    },
    
    SETTINGS: {
        UPDATE_INTERVAL: 300000,
        MAX_COMPANIES: 6,
        MAX_NEWS: 4,
        MAX_PROJECTS: 4
    }
};

// Additional free APIs
const FREE_APIS = {
    COUNTRIES: 'https://restcountries.com/v3.1/alpha/GB', // UK data
    RANDOM_USER: 'https://randomuser.me/api/?results=6&inc=name,location',
    PLACEHOLDER: 'https://jsonplaceholder.typicode.com/posts?_limit=4'
};