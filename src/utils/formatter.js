export const formatPrice = (price) => {
    if (price < 0.01) return price.toFixed(8);
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(price);
}

export const formatMarketCap = (marketCap) => {
    if (marketCap == null) return "N/A";
    if (marketCap >= 1e12) return `${(marketCap / 1e12).toFixed(2)} T`;
    if (marketCap >= 1e9) return `${(marketCap / 1e9).toFixed(2)} B`;
    if (marketCap >= 1e6) return `${(marketCap / 1e6).toFixed(2)} M`;
    if (marketCap >= 1e3) return `${(marketCap / 1e3).toFixed(2)} K`;
    return marketCap.toString();
}