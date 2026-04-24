import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchCoinData, fetchChartData } from '../api/coinGecko';
import { formatMarketCap, formatPrice } from '../utils/formatter';
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

export const CoinDetail = () => {
    const [coin, setCoin] = useState(null);
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(true);
    const { id } = useParams();
    const [chartData, setChartData] = useState([]);

    useEffect(() => {
        loadCoinData();
        loadChartData();
    }, [id]);

    const loadCoinData = async () => {
        try {
            const data = await fetchCoinData(id);
            setCoin(data);
        }
        catch (error) {
            console.error('Error fetching crypto data:', error);
        }
        finally {
            setIsLoading(false);
        }
    };

    const loadChartData = async () => {
        try {
            const data = await fetchChartData(id);

            const formattedData = data.prices.map(([timestamp, price]) => ({
                time: new Date(timestamp).toLocaleDateString("en-IN", {
                    month: "short",
                    day: "numeric"
                }),
                price: Number(price.toFixed(2))
            }));

            setChartData(formattedData);

        } catch (error) {
            console.error("Error fetching chart data:", error);
        } finally {
            setIsLoading(false);
        }
    };

    if (isLoading) {
        return <div className='app'>
            <div className="loading">
                <div className="spinner" />
                <p>Loading crypto data...</p>
            </div>
        </div>;
    }

    if (!coin) {
        return <div className='app'>
            <div className='no-results'>
                <p>Coin not found</p>
                <button onClick={() => navigate("/")}>Go Back</button>
            </div>
        </div>;
    }

    const priceChange = coin.market_data.price_change_percentage_24h;
    const isPositive = priceChange >= 0;

    return (
        <div className="app">
            {/* Header, not separate component as headers are different in both pages */}
            <header className='header'>
                <div className="header-content">
                    <div className="logo-section">
                        <h1>🚀 Crypto Tracker</h1>
                        <p>Track the latest crypto prices and trends</p>
                    </div>
                    <button className="back-button" onClick={() => navigate("/")}>← Back to Home</button>
                </div>
            </header>

            <div className="coin-detail">
                <div className="coin-header">
                    <div className='coin-title'>
                        <img src={coin.image.large} alt={coin.name} />
                        <div className='coin-info'>
                            <h1>{coin.name}</h1>
                            <p className="ymbol">{coin.symbol.toUpperCase()}</p>
                        </div>
                    </div>
                    <span className="rank">#{coin.market_cap_rank}</span>
                </div>


                <div className="coin-price-section">
                    {/* show current price */}
                    <div className="current-price">
                        <h2 className="price">{formatPrice(coin.market_data.current_price.inr)}</h2>
                        {/* show change in price in 24h */}
                        <span className={`change-badge ${isPositive ? 'positive' : 'negative'}`}>
                            {isPositive ? '↑ ' : '↓ '}
                            {Math.abs(priceChange).toFixed(2)}%
                        </span>
                    </div>
                    {/* price changes */}
                    <div className="price-ranges">
                        <div className="price-range">
                            <span className="range-label">24h High</span>
                            <span className="range-value">{formatPrice(coin.market_data.high_24h.inr)}</span>
                        </div>
                        <div className="price-range">
                            <span className="range-label">24h Low</span>
                            <span className="range-value">{formatPrice(coin.market_data.low_24h.inr)}</span>
                        </div>
                    </div>
                </div>

                {/* Chart */}
                <div className="chart-section">
                    <h3>Price Trend (Last 7 Days)</h3>
                    <ResponsiveContainer width="100%" height={400}>
                        <LineChart data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
                            <XAxis dataKey="time" stroke="#9ca3af" style={{ fontSize: "12px" }} />
                            <YAxis stroke="#9ca3af" style={{ fontSize: "12px" }} domain={["auto", "auto"]} />
                            <Tooltip contentStyle={{
                                backgroundColor: "rgba(20, 20, 40, 0.95)",
                                border: "1px solid rgba(255, 255, 255, 0.1)",
                                borderRadius: "8px",
                                color: "#e0e0e0",
                            }} />
                            <Line dataKey="price" type="monotone" stroke="#ADD8E6" strokeWidth={2} dot={false} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>

                {/* statsgrid */}
                <div className='stats-grid'>
                    <div className='stat-card'>
                        <span className = 'stat-label'>Market Cap</span>
                        <span className = 'stat-value'>₹{formatMarketCap(coin.market_data.market_cap.inr)}</span>
                    </div>
                    <div className='stat-card'>
                        <span className = 'stat-label'>Volume (24h)</span>
                        <span className = 'stat-value'>₹{formatMarketCap(coin.market_data.total_volume.inr)}</span>
                    </div>
                    <div className='stat-card'>
                        <span className = 'stat-label'>Circulating Supply</span>
                        <span className = 'stat-value'>{coin.market_data.circulating_supply?.toLocaleString() || "N/A"}</span>
                    </div>
                    <div className='stat-card'>
                        <span className = 'stat-label'>Total Supply</span>
                        <span className = 'stat-value'>{coin.market_data.total_supply?.toLocaleString() || "N/A"}</span>
                    </div>
                </div>
            </div>
            <footer className = "footer">
                <p>Data provided by CoinGecko API</p>
            </footer>
        </div>
    )
}