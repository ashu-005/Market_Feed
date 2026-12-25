const instruments = [
    { symbol: "ES=F", tradingView: "CME_MINI:ES1!", name: "E-mini S&P 500", exchange: "CME", price: 6042.75, previous: 6018.50, volume: "1.48M" },
    { symbol: "NQ=F", tradingView: "CME_MINI:NQ1!", name: "E-mini Nasdaq-100", exchange: "CME", price: 21548.25, previous: 21420.75, volume: "682K" },
    { symbol: "YM=F", tradingView: "CBOT_MINI:YM1!", name: "E-mini Dow", exchange: "CBOT", price: 43682.00, previous: 43718.00, volume: "128K" },
    { symbol: "ZB=F", tradingView: "CBOT:ZB1!", name: "30-Year T-Bond", exchange: "CBOT", price: 116.34, previous: 116.12, volume: "247K" },
    { symbol: "CL=F", tradingView: "NYMEX:CL1!", name: "Crude Oil WTI", exchange: "NYMEX", price: 68.42, previous: 67.95, volume: "288K" },
    { symbol: "NG=F", tradingView: "NYMEX:NG1!", name: "Natural Gas", exchange: "NYMEX", price: 3.714, previous: 3.682, volume: "176K" },
    { symbol: "GC=F", tradingView: "COMEX:GC1!", name: "Gold Futures", exchange: "COMEX", price: 2918.40, previous: 2898.10, volume: "182K" },
    { symbol: "SI=F", tradingView: "COMEX:SI1!", name: "Silver Futures", exchange: "COMEX", price: 32.86, previous: 32.51, volume: "91K" },
    { symbol: "^GSPC", tradingView: "SP:SPX", name: "S&P 500", exchange: "Indices", price: 6067.70, previous: 6049.24, volume: "3.41B" },
    { symbol: "^IXIC", tradingView: "NASDAQ:IXIC", name: "Nasdaq Composite", exchange: "Indices", price: 19763.46, previous: 19682.06, volume: "5.16B" },
    { symbol: "^DJI", tradingView: "DJ:DJI", name: "Dow Jones Industrial", exchange: "Indices", price: 43771.27, previous: 43842.26, volume: "412M" },
    { symbol: "^N225", tradingView: "INDEX:NKY", name: "Nikkei 225", exchange: "Indices", price: 38834.70, previous: 38695.97, volume: "N/A" },
    ...[
        ["AAPL", "NASDAQ:AAPL", "Apple Inc."],
        ["MSFT", "NASDAQ:MSFT", "Microsoft Corp."],
        ["NVDA", "NASDAQ:NVDA", "NVIDIA Corp."],
        ["AMZN", "NASDAQ:AMZN", "Amazon.com Inc."],
        ["GOOGL", "NASDAQ:GOOGL", "Alphabet Inc. Class A"],
        ["GOOG", "NASDAQ:GOOG", "Alphabet Inc. Class C"],
        ["META", "NASDAQ:META", "Meta Platforms Inc."],
        ["BRK-B", "NYSE:BRK.B", "Berkshire Hathaway Inc."],
        ["TSLA", "NASDAQ:TSLA", "Tesla Inc."],
        ["AVGO", "NASDAQ:AVGO", "Broadcom Inc."],
        ["WMT", "NASDAQ:WMT", "Walmart Inc."],
        ["JPM", "NYSE:JPM", "JPMorgan Chase & Co."],
        ["LLY", "NYSE:LLY", "Eli Lilly and Co."],
        ["V", "NYSE:V", "Visa Inc."],
        ["ORCL", "NYSE:ORCL", "Oracle Corp."],
        ["MA", "NYSE:MA", "Mastercard Inc."],
        ["XOM", "NYSE:XOM", "Exxon Mobil Corp."],
        ["COST", "NASDAQ:COST", "Costco Wholesale Corp."],
        ["NFLX", "NASDAQ:NFLX", "Netflix Inc."],
        ["JNJ", "NYSE:JNJ", "Johnson & Johnson"],
        ["PLTR", "NASDAQ:PLTR", "Palantir Technologies Inc."],
        ["ABBV", "NYSE:ABBV", "AbbVie Inc."],
        ["BAC", "NYSE:BAC", "Bank of America Corp."],
        ["PG", "NYSE:PG", "Procter & Gamble Co."],
        ["HD", "NYSE:HD", "Home Depot Inc."],
        ["CVX", "NYSE:CVX", "Chevron Corp."],
        ["KO", "NYSE:KO", "Coca-Cola Co."],
        ["GE", "NYSE:GE", "GE Aerospace"],
        ["AMD", "NASDAQ:AMD", "Advanced Micro Devices Inc."],
        ["UNH", "NYSE:UNH", "UnitedHealth Group Inc."],
        ["CAT", "NYSE:CAT", "Caterpillar Inc."],
        ["MRK", "NYSE:MRK", "Merck & Co. Inc."],
        ["CSCO", "NASDAQ:CSCO", "Cisco Systems Inc."],
        ["IBM", "NYSE:IBM", "International Business Machines Corp."],
        ["TMUS", "NASDAQ:TMUS", "T-Mobile US Inc."],
        ["WFC", "NYSE:WFC", "Wells Fargo & Co."],
        ["PM", "NYSE:PM", "Philip Morris International Inc."],
        ["GS", "NYSE:GS", "Goldman Sachs Group Inc."],
        ["RTX", "NYSE:RTX", "RTX Corp."],
        ["MCD", "NYSE:MCD", "McDonald's Corp."],
        ["ABT", "NYSE:ABT", "Abbott Laboratories"],
        ["LIN", "NASDAQ:LIN", "Linde plc"],
        ["DIS", "NYSE:DIS", "Walt Disney Co."],
        ["TMO", "NYSE:TMO", "Thermo Fisher Scientific Inc."],
        ["NOW", "NYSE:NOW", "ServiceNow Inc."],
        ["QCOM", "NASDAQ:QCOM", "Qualcomm Inc."],
        ["INTU", "NASDAQ:INTU", "Intuit Inc."],
        ["TXN", "NASDAQ:TXN", "Texas Instruments Inc."],
        ["AMAT", "NASDAQ:AMAT", "Applied Materials Inc."],
        ["PEP", "NASDAQ:PEP", "PepsiCo Inc."]
    ].map(([symbol, tradingView, name]) => ({
        symbol,
        tradingView,
        name,
        exchange: "US Stocks",
        price: null,
        previous: null,
        volume: "—"
    }))
];

let activeFilter = "All";

function formatPrice(value, symbol) {
    if (!Number.isFinite(value)) return "—";
    const digits = symbol === "NG=F" ? 3 : 2;
    const formatted = value.toLocaleString("en-US", {
        minimumFractionDigits: digits,
        maximumFractionDigits: digits
    });
    const item = instruments.find(instrument => instrument.symbol === symbol);
    return item?.exchange === "US Stocks" || symbol === "CL=F" || symbol === "GC=F" || symbol === "SI=F" || symbol === "ZB=F"
        ? `$${formatted}`
        : formatted;
}

function renderSummary() {
    const summaries = instruments.filter(item => item.exchange === "Indices");
    document.getElementById("summary").innerHTML = summaries.map(index => `
        <article class="card" data-summary-symbol="${index.symbol}">
            <div class="card-label">${index.name}</div>
            <div class="card-value">${index.price.toLocaleString("en-US", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            })}</div>
            <div class="change ${index.price >= index.previous ? "up" : "down"}">
                ${index.price >= index.previous ? "+" : ""}${((index.price - index.previous) / index.previous * 100).toFixed(2)}%
            </div>
        </article>
    `).join("");
}

function renderRows() {
    const visible = activeFilter === "All"
        ? instruments
        : instruments.filter(item => item.exchange === activeFilter);

    document.getElementById("marketRows").innerHTML = visible.map(item => {
        const hasQuote = Number.isFinite(item.price) && Number.isFinite(item.previous);
        const change = hasQuote ? item.price - item.previous : null;
        const changePercent = hasQuote && item.previous !== 0 ? (change / item.previous) * 100 : null;
        const direction = hasQuote ? (change >= 0 ? "up" : "down") : "";
        const tradingViewUrl = `https://www.tradingview.com/chart/?symbol=${encodeURIComponent(item.tradingView)}`;

        return `
            <tr data-symbol="${item.symbol}">
                <td>
                    <a class="data-link" href="${tradingViewUrl}" target="_blank" rel="noopener">
                        <span class="symbol">${item.symbol}</span>
                    </a>
                    <span class="name">${item.name}</span>
                    <span class="exchange">${item.exchange}</span>
                </td>
                <td class="price">${formatPrice(item.price, item.symbol)}</td>
                <td class="${direction}">${change === null ? "—" : `${change >= 0 ? "+" : ""}${change.toFixed(2)}`}</td>
                <td class="${direction}">${changePercent === null ? "—" : `${changePercent >= 0 ? "+" : ""}${changePercent.toFixed(2)}%`}</td>
                <td>${item.volume}</td>
            </tr>
        `;
    }).join("");
}

function setFeedStatus(state, text) {
    const status = document.getElementById("feedStatus");
    status.className = `status ${state}`;
    document.getElementById("statusText").textContent = text;
}

function formatVolume(value) {
    if (!Number.isFinite(value) || value <= 0) return "N/A";
    if (value >= 1e9) return `${(value / 1e9).toFixed(2)}B`;
    if (value >= 1e6) return `${(value / 1e6).toFixed(2)}M`;
    if (value >= 1e3) return `${(value / 1e3).toFixed(1)}K`;
    return String(value);
}

async function updateLiveData() {
    setFeedStatus("delayed", "Updating live feed...");
    const symbols = instruments.map(item => item.symbol).join(",");
    let successCount = 0;
    let liveCount = 0;
    let latestMarketTime = 0;
    const changedPrices = [];

    try {
        const response = await fetch(`/api/quotes?symbols=${encodeURIComponent(symbols)}`);
        if (!response.ok) throw new Error(`Quote request failed: ${response.status}`);

        const data = await response.json();
        const quotesBySymbol = new Map(
            (data.quotes || [])
                .filter(quote => !quote.error)
                .map(quote => [quote.symbol, quote])
        );

        instruments.forEach(item => {
            const quote = quotesBySymbol.get(item.symbol);
            if (!quote) {
                console.warn(`Unable to update ${item.symbol}`);
                return;
            }

            const price = Number(quote.price);
            const previous = Number(quote.previous);
            if (!Number.isFinite(price) || !Number.isFinite(previous)) return;

            if (price !== item.price) {
                changedPrices.push({
                    symbol: item.symbol,
                    direction: price >= item.price ? "up" : "down"
                });
            }
            item.price = price;
            item.previous = previous;
            if (Number.isFinite(quote.volume)) item.volume = formatVolume(quote.volume);
            item.marketState = quote.marketState;
            latestMarketTime = Math.max(latestMarketTime, Number(quote.regularMarketTime) || 0);
            successCount += 1;
            if (quote.marketState === "REGULAR" || quote.marketState === "PRE" || quote.marketState === "PREPRE" || quote.marketState === "POST" || quote.marketState === "POSTPOST") {
                liveCount += 1;
            }
        });
    } catch (error) {
        console.warn("Live quote batch unavailable:", error);
    }

    renderSummary();
    renderRows();
    changedPrices.forEach(change => {
        const row = document.querySelector(`tr[data-symbol="${CSS.escape(change.symbol)}"]`);
        const summary = document.querySelector(`[data-summary-symbol="${CSS.escape(change.symbol)}"]`);
        [row, summary].forEach(element => {
            if (!element) return;
            element.classList.remove("flash-up", "flash-down");
            void element.offsetWidth;
            element.classList.add(change.direction === "up" ? "flash-up" : "flash-down");
        });

        if (row) {
            const priceElement = row.querySelector(".price");
            if (priceElement) {
                priceElement.classList.remove("tick-up", "tick-down");
                void priceElement.offsetWidth;
                priceElement.classList.add(change.direction === "up" ? "tick-up" : "tick-down");
            
            }
        }
    });

    if (successCount === instruments.length) {
        const quoteTime = latestMarketTime
            ? ` - ${new Date(latestMarketTime * 1000).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })}`
            : "";
        setFeedStatus(liveCount > 0 ? "live" : "delayed", liveCount > 0 ? `Live market data${quoteTime}` : `Market quote data${quoteTime}`);
    } else if (successCount > 0) {
        setFeedStatus("delayed", `Live + fallback (${successCount}/${instruments.length})`);
    } else {
        setFeedStatus("offline", "Feed unavailable - fallback data");
    }
}

function updateClock() {
    document.getElementById("clock").textContent =
        `Updated ${new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit"
        })}`;
}

renderSummary();
renderRows();
updateClock();
document.getElementById("filters").addEventListener("click", event => {
    const button = event.target.closest(".filter");
    if (!button) return;

    activeFilter = button.dataset.filter;
    document.querySelectorAll(".filter").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    renderRows();
});

updateLiveData();
setInterval(updateLiveData, 30000);
setInterval(updateClock, 1000);
