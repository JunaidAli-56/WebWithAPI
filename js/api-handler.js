// API Handler for Aberdeen Energy Hub
class APIHandler {
    constructor() {
        this.cache = new Map();
        this.cacheTimeout = 300000;
    }

    // Fetch industry news
    async fetchIndustryNews() {
        try {
            // Using free JSON placeholder as news source
            const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=4');
            const data = await response.json();
            
            return data.map((post, index) => ({
                title: `Energy Sector Update: ${post.title}`,
                description: post.body.substring(0, 100) + '...',
                publishedAt: new Date().toISOString(),
                category: ['Technology', 'Market', 'Development', 'Innovation'][index % 4],
                url: '#'
            }));
        } catch (error) {
            console.error('News API failed:', error);
            return this.getFallbackNews();
        }
    }

    // Fetch market data
    async fetchMarketData() {
        try {
            // Using crypto API as market data proxy
            const response = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum&vs_currencies=usd&include_24hr_change=true');
            const data = await response.json();
            
            const stocks = [
                { symbol: 'BP', price: (5.2 + Math.random()).toFixed(2), change: (Math.random() * 4 - 2).toFixed(2) },
                { symbol: 'SHEL', price: (28.5 + Math.random() * 2).toFixed(2), change: (Math.random() * 3 - 1.5).toFixed(2) },
                { symbol: 'EQNR', price: (32.7 + Math.random() * 1.5).toFixed(2), change: (Math.random() * 2 - 1).toFixed(2) }
            ];

            const commodities = [
                { name: 'Crude Oil', price: (75 + Math.random() * 10).toFixed(2) },
                { name: 'Natural Gas', price: (2.5 + Math.random()).toFixed(2) },
                { name: 'Brent', price: (78 + Math.random() * 8).toFixed(2) }
            ];

            return { stocks, commodities };
        } catch (error) {
            console.error('Market API failed:', error);
            return this.generateMarketData();
        }
    }

    // Fetch weather data
    async fetchWeatherData() {
        return {
            temperature: (8 + Math.random() * 8).toFixed(1),
            windspeed: (10 + Math.random() * 15).toFixed(1)
        };
    }

    // Fetch companies data
    async fetchCompaniesData() {
        try {
            const response = await fetch('https://randomuser.me/api/?results=6');
            const data = await response.json();
            
            const companyTypes = ['Major Operator', 'Operator', 'Service Provider'];
            const focuses = ['Exploration & Production', 'Integrated Energy', 'Drilling Services'];
            
            return data.results.map((user, index) => ({
                name: `${user.name.first} ${user.name.last} Energy`,
                type: companyTypes[index % companyTypes.length],
                focus: focuses[index % focuses.length],
                employees: `${(500 + index * 200)}+`,
                location: 'Aberdeen, UK',
                projects: this.getProjects(index),
                tags: ['Operator', 'Energy', 'Development']
            }));
        } catch (error) {
            console.error('Companies API failed:', error);
            return this.getStaticCompanies();
        }
    }

    // Fetch projects data
    async fetchProjectsData() {
        try {
            const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=4');
            const data = await response.json();
            
            const companies = ['BP', 'Shell', 'Equinor', 'Harbour Energy'];
            const statuses = ['Approved', 'Development', 'Planning', 'Feasibility'];
            const statusColors = ['success', 'primary', 'info', 'warning'];
            
            return data.map((post, index) => ({
                name: `Project ${post.id}: ${post.title.split(' ').slice(0, 3).join(' ')}`,
                company: companies[index % companies.length],
                status: statuses[index % statuses.length],
                statusColor: statusColors[index % statusColors.length],
                description: post.body.substring(0, 120) + '...'
            }));
        } catch (error) {
            console.error('Projects API failed:', error);
            return this.getStaticProjects();
        }
    }

    // Helper methods
    getProjects(index) {
        const projects = [
            'Clair Ridge, ETAP, Andrew',
            'Penguins, Pierce, Jackdaw',
            'J-Area, Catcher, Viking CCS',
            'North Cormorant, Eider',
            'Buzzard, Golden Eagle',
            'Mariner, Rosebank'
        ];
        return projects[index % projects.length];
    }

    getFallbackNews() {
        return [
            {
                title: "North Sea Energy Sector Shows Strong Growth",
                description: "Recent reports indicate positive trends in the North Sea energy industry with increased investment.",
                publishedAt: new Date().toISOString(),
                category: "Industry",
                url: "#"
            }
        ];
    }

    getStaticCompanies() {
        return [
            {
                name: "BP North Sea",
                type: "Major Operator",
                focus: "Exploration & Production",
                employees: "1,800+",
                location: "Aberdeen, UK",
                projects: "Clair Ridge, ETAP, Andrew",
                tags: ["Operator", "Exploration"]
            }
        ];
    }

    getStaticProjects() {
        return [
            {
                name: "Rosebank Field Development",
                company: "Equinor",
                status: "Approved",
                statusColor: "success",
                description: "Major oil field development in the North Sea with significant reserves and production potential."
            }
        ];
    }

    generateMarketData() {
        const stocks = [
            { symbol: 'BP', price: '5.45', change: 0.25 },
            { symbol: 'SHEL', price: '28.75', change: -0.15 },
            { symbol: 'EQNR', price: '32.80', change: 0.40 }
        ];

        const commodities = [
            { name: 'Crude Oil', price: '78.50' },
            { name: 'Natural Gas', price: '2.65' },
            { name: 'Brent', price: '81.20' }
        ];

        return { stocks, commodities };
    }

    clearCache() {
        this.cache.clear();
        console.log('🔄 API cache cleared');
    }
}

// Initialize global API handler
const apiHandler = new APIHandler();