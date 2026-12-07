const http = require("http");
const fs = require("fs");
const path = require("path");
const { timingSafeEqual } = require("crypto");

const root = __dirname;
const port = Number(process.env.PORT || 4173);
const dashboardPassword = process.env.DASHBOARD_PASSWORD;
const quoteCache = new Map();
if (process.env.NODE_ENV === "production" && !dashboardPassword) {
    throw new Error("DASHBOARD_PASSWORD must be set in production");
}
const allowedSymbols = new Set([
    "ES=F", "NQ=F", "YM=F", "ZB=F", "CL=F", "NG=F", "GC=F", "SI=F",
    "^GSPC", "^IXIC", "^DJI", "^N225",
    "AAPL", "MSFT", "NVDA", "AMZN", "GOOGL", "GOOG", "META", "BRK-B",
    "TSLA", "AVGO", "WMT", "JPM", "LLY", "V", "ORCL", "MA", "XOM",
    "COST", "NFLX", "JNJ", "PLTR", "ABBV", "BAC", "PG", "HD", "CVX",
    "KO", "GE", "AMD", "UNH", "CAT", "MRK", "CSCO", "IBM", "TMUS",
    "WFC", "PM", "GS", "RTX", "MCD", "ABT", "LIN", "DIS", "TMO",
    "NOW", "QCOM", "INTU", "TXN", "AMAT", "PEP"
]);

const mimeTypes = {
    ".html": "text/html; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".json": "application/json; charset=utf-8"
};

async function getYahooQuote(symbol) {
    const cached = quoteCache.get(symbol);
    if (cached && Date.now() - cached.time < 30000) return cached.quote;

    const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}?interval=1m&range=1d`;
    const response = await fetch(url, {
        headers: {
            "User-Agent": "Mozilla/5.0",
            "Accept": "application/json"
        }
    });
    if (!response.ok) throw new Error(`Yahoo returned ${response.status}`);

    const data = await response.json();
    const meta = data.chart?.result?.[0]?.meta;
    if (!meta) throw new Error("No quote data");

    const quote = {
        symbol,
        price: Number(meta.regularMarketPrice),
        previous: Number(meta.chartPreviousClose ?? meta.previousClose ?? meta.regularMarketPreviousClose),
        volume: Number(meta.regularMarketVolume),
        marketState: meta.marketState || "UNKNOWN",
        regularMarketTime: Number(meta.regularMarketTime)
    };
    if (!Number.isFinite(quote.price) || !Number.isFinite(quote.previous)) {
        throw new Error("Invalid quote data");
    }

    quoteCache.set(symbol, { time: Date.now(), quote });
    return quote;
}

function serveStatic(req, res) {
    let pathname = new URL(req.url, `http://${req.headers.host}`).pathname;
    if (pathname === "/") pathname = "/index.html";

    const filePath = path.normalize(path.join(root, pathname));
    if (!filePath.startsWith(root)) {
        res.writeHead(403);
        res.end("Forbidden");
        return;
    }

    fs.readFile(filePath, (error, content) => {
        if (error) {
            res.writeHead(error.code === "ENOENT" ? 404 : 500);
            res.end(error.code === "ENOENT" ? "Not found" : "Server error");
            return;
        }

        res.writeHead(200, {
            "Content-Type": mimeTypes[path.extname(filePath)] || "application/octet-stream",
            "Cache-Control": "no-store"
        });
        res.end(content);
    });
}

function safeEqual(left, right) {
    const leftBuffer = Buffer.from(left);
    const rightBuffer = Buffer.from(right);
    return leftBuffer.length === rightBuffer.length && timingSafeEqual(leftBuffer, rightBuffer);
}

function isAuthorized(req) {
    const authorization = req.headers.authorization || "";
    if (!authorization.startsWith("Basic ")) return false;

    const credentials = Buffer.from(authorization.slice(6), "base64").toString("utf8");
    const separator = credentials.indexOf(":");
    if (separator < 0) return false;

    return safeEqual(credentials.slice(0, separator), "viewer") &&
        safeEqual(credentials.slice(separator + 1), dashboardPassword);
}

const server = http.createServer(async (req, res) => {
    const url = new URL(req.url, `http://${req.headers.host}`);
    if (url.pathname === "/health") {
        res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
        res.end("ok");
        return;
    }

    if (dashboardPassword && !isAuthorized(req)) {
        res.writeHead(401, {
            "WWW-Authenticate": 'Basic realm="Market Dashboard", charset="UTF-8"',
            "Content-Type": "text/plain; charset=utf-8"
        });
        res.end("Authentication required");
        return;
    }

    if (url.pathname === "/api/quotes") {
        const symbols = (url.searchParams.get("symbols") || "")
            .split(",")
            .map(symbol => symbol.trim())
            .filter(Boolean)
            .slice(0, 100);

        res.setHeader("Content-Type", "application/json; charset=utf-8");
        res.setHeader("Cache-Control", "no-store");

        const quotes = [];
        for (let offset = 0; offset < symbols.length; offset += 8) {
            const batch = symbols.slice(offset, offset + 8);
            const batchQuotes = await Promise.all(batch.map(async symbol => {
                if (!allowedSymbols.has(symbol)) return { symbol, error: "Unsupported symbol" };
                try {
                    return await getYahooQuote(symbol);
                } catch (error) {
                    return { symbol, error: error.message };
                }
            }));
            quotes.push(...batchQuotes);
        }
        res.end(JSON.stringify({ quotes }));
        return;
    }

    serveStatic(req, res);
});

server.listen(port, () => {
    console.log(`Market dashboard listening at http://127.0.0.1:${port}`);
});
