import { useEffect, useState } from 'react';
import { fetchCryptos } from '../api/coinGecko';
import { CryptoCard } from '../components/CryptoCard';

export const Home = () => {

    const [cryptoList, setCryptoList] = useState([]);
    const [filteredList, setFilteredList] = useState([]); //to keep track of filtered list based on user input
    const [isLoading, setIsLoading] = useState(true);
    const [view, setView] = useState('grid'); // 'grid' or 'list'
    const [sortBy, setSortBy] = useState('market_cap_rank'); // default sorting by rank
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        const interval = setInterval(fetchCryptodata, 30000);  //fetch data every 30 sec
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        filterandSSort();
    }, [sortBy, cryptoList, searchQuery]);  //runs when sortBy or cryptoList changes

    const fetchCryptodata = async () => {
        try {
            const data = await fetchCryptos();
            setCryptoList(data);
        }
        catch (error) {
            console.error('Error fetching crypto data:', error);
        }
        finally {
            setIsLoading(false);
        }
    };

    const filterandSSort = () => {
        let filtered = cryptoList.filter(crypto =>
            crypto.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            crypto.symbol.toLowerCase().includes(searchQuery.toLowerCase())
        );
        filtered.sort((a, b) => {
            switch (sortBy) {
                case 'name':
                    return a.name.localeCompare(b.name);
                case 'current_price':
                    return a.current_price - b.current_price;
                case 'price_change_percentage_24h':
                    return b.price_change_percentage_24h - a.price_change_percentage_24h;
                case 'price_change_24h':
                    return b.price_change_24h - a.price_change_24h;
                case 'market_cap':
                    return b.market_cap - a.market_cap;
                default:
                    return a.market_cap_rank - b.market_cap_rank; // default sorting by rank
            }
        })
        setFilteredList(filtered);
    }

    return (
        // Everything to display goes here
        
        <div className="app">
            {/* Header, not separate component as headers are different in both pages */}
            <header className='header'>
                <div className = "header-content">
                    <div className = "logo-section">
                        <h1>🚀 Crypto Tracker</h1>
                        <p>Track the latest crypto prices and trends</p>
                    </div>
                    {/* Search */}
                    <div className = "search-section">
                        <input type = "text" placeholder = "Search cryptos..." className='search-input'
                        onChange={(e) => setSearchQuery(e.target.value)}
                        value = {searchQuery} />
                    </div>
                </div>
            </header>

            {/* Filter and View Controls */}
            <div className = "controls">
                <div className = "filter-group">
                    <label>Sort By:</label>
                    <select value = {sortBy} onChange={(e) => setSortBy(e.target.value)}>
                        <option value="market_cap_rank">Rank</option>
                        <option value="name">Name</option>
                        <option value = "current_price">Price (Low to High)</option>
                        <option value = "price_change_percentage_24h">Price (High to Low)</option>
                        <option value = "price_change_24h">24 Change</option>
                        <option value = "market_cap">Market Cap</option>
                    </select>
                </div>

                <div className = "view-toggle">
                    <button className = {view === 'grid' ? 'active' : ''} onClick={() => setView('grid')}>
                        Grid
                    </button>
                    <button className = {view === 'list' ? 'active' : ''} onClick={() => setView('list')}>
                        List
                    </button>
                    {/* we need to track which view user is in and apply list or grid accordingly */}
                </div>
            </div>

            {/* Loading */}
            {isLoading ? (
                <div className="loading">
                    <div className="spinner" />
                    <p>Loading crypto data...</p>
                </div>
            ) : (
                <div className={`crypto-container ${view}`}>
                    {filteredList.map((crypto, key) => (
                        <CryptoCard crypto = {crypto} key = {key} />
                    ))}
                </div>
            )}
            <footer className = "footer">
                <p>Data provided by CoinGecko API</p>
            </footer>
        </div>
    );
}