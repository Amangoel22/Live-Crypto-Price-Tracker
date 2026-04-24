const BASE_URL = 'https://api.coingecko.com/api/v3';

export const fetchCryptos = async () => {
    const response = await fetch(`${BASE_URL}/coins/markets?vs_currency=inr`);
    if (!response.ok) {
        throw new Error('Failed to fetch cryptos');
    }
    return response.json();
}

export const fetchCoinData = async (coinId) => {
    const response = await fetch(`${BASE_URL}/coins/${coinId}`);
    if (!response.ok) {
        throw new Error('Failed to fetch coin data');
    }
    return response.json();
}

export const fetchChartData = async (coinId) => {
    const response = await fetch(`${BASE_URL}/coins/${coinId}/market_chart?vs_currency=inr&days=7`);
    if (!response.ok) {
        throw new Error('Failed to fetch chart data');
    }
    return response.json();
}