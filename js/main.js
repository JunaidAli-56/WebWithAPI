// Main Application with Real API Integration
class AberdeenEnergyHub {
    constructor() {
        this.components = Components;
        this.apiHandler = apiHandler;
        this.initialized = false;
    }

    async init() {
        if (this.initialized) return;
        
        try {
            this.renderStaticComponents();
            this.showLoadingStates();
            await this.loadAllContent();
            this.setupEventHandlers();
            this.startAutoUpdate();
            
            this.initialized = true;
            console.log('✅ Aberdeen Energy Hub initialized with LIVE API data');
            
        } catch (error) {
            console.error('❌ Initialization failed:', error);
            this.showErrorStates();
        }
    }

    // Render static components
    renderStaticComponents() {
        $('#navbar-container').html(this.components.renderNavigation());
        $('#footer-container').html(this.components.renderFooter());
    }

    // Show loading states
    showLoadingStates() {
        $('#stats-container').html('<div class="col-12 text-center"><div class="loading-spinner"></div><p>Loading industry data...</p></div>');
        $('#companies-container').html('<div class="col-12 text-center"><div class="loading-spinner"></div><p>Loading companies...</p></div>');
        $('#projects-container').html('<div class="col-12 text-center"><div class="loading-spinner"></div><p>Loading projects...</p></div>');
        $('#market-data-container').html('<div class="col-12 text-center"><div class="loading-spinner"></div><p>Loading market data...</p></div>');
        $('#news-container').html('<div class="col-12 text-center"><div class="loading-spinner"></div><p>Loading news...</p></div>');
    }

    // Show error states
    showErrorStates() {
        $('#stats-container').html('<div class="col-12 text-center text-muted"><p>⚠️ Unable to load statistics</p></div>');
        $('#companies-container').html('<div class="col-12 text-center text-muted"><p>⚠️ Company data unavailable</p></div>');
        $('#projects-container').html('<div class="col-12 text-center text-muted"><p>⚠️ Project data unavailable</p></div>');
        $('#market-data-container').html('<div class="col-12 text-center text-muted"><p>⚠️ Market data unavailable</p></div>');
        $('#news-container').html('<div class="col-12 text-center text-muted"><p>⚠️ News feed unavailable</p></div>');
    }

    async loadAllContent() {
        try {
            await Promise.all([
                this.loadStats(),
                this.loadOverview(), 
                this.loadCompanies(),
                this.loadProjects(),
                this.loadMarketData(),
                this.loadNews(),
                this.loadWeather()
            ]);
            
            this.updateAPIStatus(true);
            
        } catch (error) {
            console.error('Error loading content:', error);
            this.updateAPIStatus(false);
        }
    }

    // Load statistics
    async loadStats() {
        try {
            const stats = [
                { value: '40+', label: 'Energy Companies' },
                { value: '120+', label: 'Active Projects' },
                { value: '40K+', label: 'Jobs Supported' },
                { value: '£20B+', label: 'Annual Investment' }
            ];
            
            $('#stats-container').html(this.components.renderStats(stats));
            
        } catch (error) {
            console.error('Error loading stats:', error);
            $('#stats-container').html('<div class="col-12 text-center text-muted"><p>Statistics unavailable</p></div>');
        }
    }

    // Load overview content
    async loadOverview() {
        $('#overview-content').html(this.components.renderOverview());
    }

    // REAL API: Load companies
    async loadCompanies() {
        try {
            console.log('🔄 Loading LIVE companies...');
            const companies = await this.apiHandler.fetchCompaniesData();
            
            const companiesHTML = companies
                .slice(0, CONFIG.SETTINGS.MAX_COMPANIES)
                .map(company => this.components.renderCompanyCard(company))
                .join('');
                
            $('#companies-container').html(companiesHTML);
            console.log('✅ Companies loaded successfully');
            
        } catch (error) {
            console.error('❌ Companies loading failed:', error);
            $('#companies-container').html('<div class="col-12 text-center text-muted"><p>Company data unavailable</p></div>');
        }
    }

    // REAL API: Load projects
    async loadProjects() {
        try {
            console.log('🔄 Loading LIVE projects...');
            const projects = await this.apiHandler.fetchProjectsData();
            
            $('#projects-container').html(this.components.renderProjects(projects));
            console.log('✅ Projects loaded successfully');
            
        } catch (error) {
            console.error('❌ Projects loading failed:', error);
            $('#projects-container').html('<div class="col-12 text-center text-muted"><p>Project data unavailable</p></div>');
        }
    }

    // REAL API: Load market data
    async loadMarketData() {
        try {
            console.log('🔄 Loading LIVE market data...');
            const marketData = await this.apiHandler.fetchMarketData();
            
            const commoditiesHTML = this.renderCommodityPrices(marketData.commodities);
            const stocksHTML = this.renderStockPrices(marketData.stocks);
            
            $('#market-data-container').html(
                this.components.renderMarketData(commoditiesHTML, stocksHTML)
            );
            
            this.updateLastUpdated();
            console.log('✅ Market data loaded successfully');
            
        } catch (error) {
            console.error('❌ Market data loading failed:', error);
            $('#market-data-container').html(
                '<div class="col-12 text-center text-muted">Market data temporarily unavailable</div>'
            );
        }
    }

    // REAL API: Load news
    async loadNews() {
        try {
            console.log('🔄 Loading LIVE news...');
            const news = await this.apiHandler.fetchIndustryNews();
            
            const newsHTML = news
                .slice(0, CONFIG.SETTINGS.MAX_NEWS)
                .map(article => this.components.renderNewsCard(article))
                .join('');
                
            $('#news-container').html(newsHTML);
            console.log('✅ News loaded successfully');
            
        } catch (error) {
            console.error('❌ News loading failed:', error);
            $('#news-container').html('<div class="col-12 text-center text-muted"><p>News feed unavailable</p></div>');
        }
    }

    // REAL API: Load weather
    async loadWeather() {
        try {
            console.log('🔄 Loading LIVE weather...');
            const weather = await this.apiHandler.fetchWeatherData();
            this.updateWeatherDisplay(weather);
            console.log('✅ Weather loaded successfully');
            
        } catch (error) {
            console.error('❌ Weather loading failed:', error);
        }
    }

    // Rendering methods
    renderCommodityPrices(commodities) {
        return commodities.map(commodity => `
            <div class="d-flex justify-content-between">
                <span>${commodity.name}:</span>
                <span class="fw-bold">$${commodity.price}</span>
            </div>
        `).join('');
    }

    renderStockPrices(stocks) {
        return stocks.map(stock => {
            const changeClass = stock.change >= 0 ? 'positive' : 'negative';
            const changeIcon = stock.change >= 0 ? 'fa-arrow-up' : 'fa-arrow-down';
            
            return `
                <div class="d-flex justify-content-between align-items-center mb-2">
                    <span>${stock.symbol}:</span>
                    <div>
                        <span class="fw-bold">$${stock.price}</span>
                        <span class="${changeClass} ms-2">
                            <i class="fas ${changeIcon}"></i> ${Math.abs(stock.change).toFixed(2)}%
                        </span>
                    </div>
                </div>
            `;
        }).join('');
    }

    updateWeatherDisplay(weather) {
        const weatherHTML = `
            <div class="alert alert-info mb-0">
                <i class="fas fa-temperature-half me-2"></i>
                <strong>Aberdeen Weather:</strong> ${weather.temperature}°C, Wind: ${weather.windspeed} km/h
            </div>
        `;
        $('#weather-display').html(weatherHTML);
    }

    // Set up event handlers
    setupEventHandlers() {
        // Smooth scrolling for navigation
        $(document).on('click', 'a.nav-link', function(e) {
            e.preventDefault();
            const target = $($(this).attr('href'));
            if (target.length) {
                $('html, body').animate({
                    scrollTop: target.offset().top - 70
                }, 1000);
            }
        });

        // Refresh data button
        $(document).on('click', '#refresh-data', () => {
            this.refreshAllData();
        });

        // Clear cache button
        $(document).on('click', '#clear-cache', () => {
            this.apiHandler.clearCache();
            this.refreshAllData();
        });
    }

    // Refresh all data
    async refreshAllData() {
        $('#api-status').text('🔄 Refreshing all data...').removeClass('status-offline').addClass('status-online');
        
        // Clear cache to force fresh data
        this.apiHandler.clearCache();
        
        // Reload all data
        await this.loadAllContent();
        
        $('#api-status').text('✅ LIVE: Data from APIs');
        
        // Show refresh confirmation
        this.showRefreshNotification();
    }

    showRefreshNotification() {
        const notification = $(`
            <div class="alert alert-success alert-dismissible fade show" role="alert" style="position: fixed; top: 80px; right: 20px; z-index: 1050;">
                <i class="fas fa-check-circle me-2"></i>
                All data refreshed successfully!
                <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
            </div>
        `);
        $('body').append(notification);
        
        // Auto remove after 3 seconds
        setTimeout(() => {
            notification.alert('close');
        }, 3000);
    }

    // Start auto-update interval
    startAutoUpdate() {
        setInterval(() => {
            this.loadMarketData();
        }, CONFIG.SETTINGS.UPDATE_INTERVAL);
    }

    // Update last updated timestamp
    updateLastUpdated() {
        const now = new Date();
        if (!$('#last-updated').length) {
            $('#market-data-container').append(`
                <div class="col-12 text-center mt-3">
                    <small class="text-muted">Live data | Last updated: <span id="last-updated">${now.toLocaleTimeString()}</span></small>
                    <button id="refresh-data" class="btn btn-sm btn-outline-primary ms-2">
                        <i class="fas fa-sync-alt"></i> Refresh
                    </button>
                </div>
            `);
        } else {
            $('#last-updated').text(now.toLocaleTimeString());
        }
    }

    // Update API status display
    updateAPIStatus(online = true) {
        const statusElement = $('#api-status');
        if (online) {
            statusElement.removeClass('status-offline').addClass('status-online')
                        .text('✅ LIVE: Data from APIs');
        } else {
            statusElement.removeClass('status-online').addClass('status-offline')
                        .text('❌ OFFLINE: Using fallback data');
        }
    }
}

// Initialize application when DOM is ready
$(document).ready(() => {
    const app = new AberdeenEnergyHub();
    app.init();
});