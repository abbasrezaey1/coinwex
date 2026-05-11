(function ($) {
  "use strict";

  const lastPrices = {};

  function applyTinyAnimation(price) {
    let change = price * (Math.random() * 0.003 - 0.0015); // ±0.15%
    return price + change;
  }

  function fetchRealPrices() {
    const ids = [
      "bitcoin", "ethereum", "binancecoin", "arbitrum", "wrapped-bitcoin",
      "polygon", "weth", "optimism", "staked-ether", "wrapped-steth", "arbitrum-ethereum"
    ];

    const url = `https://api.coingecko.com/api/v3/simple/price?ids=${ids.join(",")}&vs_currencies=usd`;

    $.getJSON(url, function (data) {
      updateMarketPrice("Bitcoin", data.bitcoin?.usd);
      updateMarketPrice("Ethereum", data.ethereum?.usd);
      updateMarketPrice("Binance", data.binancecoin?.usd);
      updateMarketPrice("ARB", data.arbitrum?.usd);
      updateMarketPrice("WBTC", data["wrapped-bitcoin"]?.usd);
      updateMarketPrice("MATIC", data.polygon?.usd);
      updateMarketPrice("WETH", data.weth?.usd);
      updateMarketPrice("OP_ETH", data.optimism?.usd);
      updateMarketPrice("arb_ETH", data["arbitrum-ethereum"]?.usd);
      updateMarketPrice("WSTETH", data["wrapped-steth"]?.usd);
    });
  }

  function updateMarketPrice(name, realPrice) {
    $(".coin-item, .coin-box").each(function () {
      let coinName = $(this).find(".title p").text().trim();
      let priceEl = $(this).find(".text-small, .coin-price span:first");
      let percentEl = $(this).find(".coin-price span:last");

      if (coinName === name && realPrice) {
        let oldPrice = parseFloat(priceEl.text().replace(/[$,]/g, ""));
        if (isNaN(oldPrice) || oldPrice === 0 || !lastPrices[name]) {
          lastPrices[name] = realPrice;
          priceEl.text(`$${realPrice.toFixed(2)}`);
          percentEl.text("+0.00%");
          percentEl.removeClass().addClass("text-primary");
          return;
        }

        lastPrices[name] = realPrice;
        priceEl.text(`$${realPrice.toFixed(2)}`);
        let diff = ((realPrice - oldPrice) / oldPrice) * 100;
        percentEl.text((diff >= 0 ? "+" : "") + diff.toFixed(2) + "%");
        percentEl.removeClass().addClass(diff >= 0 ? "text-primary" : "text-danger");
      } else if (!lastPrices[coinName]) {
        let base = parseFloat(priceEl.text().replace(/[$,]/g, "")) || 1;
        let variation = base * (Math.random() * 0.002 + 0.001); // 0.1%–0.3%
        variation *= Math.random() < 0.5 ? -1 : 1;
        let newPrice = base + variation;
        priceEl.text(`$${newPrice.toFixed(2)}`);
        let diff = (variation / base) * 100;
        percentEl.text((diff >= 0 ? "+" : "") + diff.toFixed(2) + "%");
        percentEl.removeClass().addClass(diff >= 0 ? "text-primary" : "text-danger");
      }
    });
  }

  function animatePricesSlightly() {
    $(".coin-item, .coin-box").each(function () {
      let name = $(this).find(".title p").text().trim();
      if (!lastPrices[name]) return;

      let basePrice = lastPrices[name];
      let fakePrice = applyTinyAnimation(basePrice);
      let priceEl = $(this).find(".text-small, .coin-price span:first");
      let percentEl = $(this).find(".coin-price span:last");

      let oldDisplayed = parseFloat(priceEl.text().replace(/[$,]/g, ""));
      if (isNaN(oldDisplayed)) oldDisplayed = basePrice;
      if (Math.abs(fakePrice - oldDisplayed) < 0.01) return;

      priceEl.text(`$${fakePrice.toFixed(2)}`);
      let diff = ((fakePrice - basePrice) / basePrice) * 100;
      percentEl.text((diff >= 0 ? "+" : "") + diff.toFixed(2) + "%");
      percentEl.removeClass().addClass(diff >= 0 ? "text-primary" : "text-danger");
    });
  }

  $(window).on("load", function () {
    fetchRealPrices();
    setInterval(fetchRealPrices, 60000); // every 60s
    setInterval(animatePricesSlightly, 4000); // every 4s
  });

})(jQuery);
