(function ($) {
  "use strict";

  const tfLineChart = (function () {
    const charts = {};
    const lastPrices = {};

    function applyTinyAnimation(price) {
      let change = price * (Math.random() * 0.003 - 0.0015); // ±0.15%
      return price + change;
    }

    function initializeChart(chartId, data, color) {
      const options = {
        series: [{ data }],
        colors: [color],
        chart: {
          type: "line",
          maxWidth: 96,
          height: 26,
          sparkline: { enabled: true },
        },
        stroke: {
          curve: "smooth",
          width: 1,
        },
        tooltip: { enabled: false },
      };
      charts[chartId] = new ApexCharts(document.querySelector(chartId), options);
      charts[chartId].render();
    }

function fetchRealPrices() {
  const ids = [
    "bitcoin",
    "ethereum",
    "binancecoin",
    "arbitrum",
    "wrapped-bitcoin",
    "polygon",
    "weth",
    "optimism",
    "staked-ether",
    "wrapped-steth",
    "arbitrum-ethereum"
  ];

  const url = `https://api.coingecko.com/api/v3/simple/price?ids=${ids.join(",")}&vs_currencies=usd`;

  $.getJSON(url, function (data) {
    console.log("Bitcoin:", data.bitcoin?.usd);
    updateMarketPrice("Bitcoin", data.bitcoin?.usd);

    console.log("Ethereum:", data.ethereum?.usd);
    updateMarketPrice("Ethereum", data.ethereum?.usd);

    console.log("Binance:", data.binancecoin?.usd);
    updateMarketPrice("Binance", data.binancecoin?.usd);

    console.log("ARB:", data.arbitrum?.usd);
    updateMarketPrice("ARB", data.arbitrum?.usd);

    console.log("WBTC:", data["wrapped-bitcoin"]?.usd);
    updateMarketPrice("WBTC", data["wrapped-bitcoin"]?.usd);

    console.log("MATIC:", data.polygon?.usd);
    updateMarketPrice("MATIC", data.polygon?.usd);

    console.log("WETH:", data.weth?.usd);
    updateMarketPrice("WETH", data.weth?.usd);

    console.log("OP_ETH (Optimism):", data.optimism?.usd);
    updateMarketPrice("OP_ETH", data.optimism?.usd);

    console.log("arb_ETH (Arbitrum ETH):", data["arbitrum-ethereum"]?.usd);
    updateMarketPrice("arb_ETH", data["arbitrum-ethereum"]?.usd);

    console.log("WSTETH:", data["wrapped-steth"]?.usd);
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
  percentEl.removeClass("coin-btn increase decrease text-primary text-danger").addClass("text-primary");
  return;
}


          lastPrices[name] = realPrice;

          priceEl.text(`$${realPrice.toFixed(2)}`);

          let diff = ((realPrice - oldPrice) / oldPrice) * 100;
          percentEl.text((diff >= 0 ? "+" : "") + diff.toFixed(2) + "%");

          percentEl.removeClass("coin-btn increase decrease text-primary text-danger");
          percentEl.addClass(diff >= 0 ? "text-primary" : "text-danger");
        } else if (!lastPrices[coinName]) {
          // Fallback if coin not in API
          let base = parseFloat(priceEl.text().replace(/[$,]/g, "")) || 1;
          let variation = base * (Math.random() * 0.002 + 0.001); // 0.1%–0.3%
          variation *= Math.random() < 0.5 ? -1 : 1;
          let newPrice = base + variation;

          priceEl.text(`$${newPrice.toFixed(2)}`);

          let diff = (variation / base) * 100;
          percentEl.text((diff >= 0 ? "+" : "") + diff.toFixed(2) + "%");

          percentEl.removeClass("coin-btn increase decrease text-primary text-danger");
          percentEl.addClass(diff >= 0 ? "text-primary" : "text-danger");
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

        percentEl.removeClass("coin-btn increase decrease text-primary text-danger");
        percentEl.addClass(diff >= 0 ? "text-primary" : "text-danger");
      });
    }

    function updateCharts() {
      animatePricesSlightly();
      updateChart("#line-chart-1", [20, 50, 7, 100, 8, 80, 100]);
      updateChart("#line-chart-2", [20, 50, 7, 100, 8, 80, 100]);
      updateChart("#line-chart-3", [5, 30, 20, 80, 50, 100, 80, 3, 20, 90]);
    }

    function updateChart(chartId, data) {
      if (charts[chartId]) {
        charts[chartId].updateSeries([{ data: data.map(v => applyTinyAnimation(v)) }]);
      }
    }

    return {
      init: function () {},
      load: function () {
        initializeChart("#line-chart-1", [20, 50, 7, 100, 8, 80, 100], "#D250FF");
        initializeChart("#line-chart-2", [20, 50, 7, 100, 8, 80, 100], "#25C866");
        initializeChart("#line-chart-3", [5, 30, 20, 80, 50, 100, 80, 3, 20, 90], "#0082FE");

        fetchRealPrices();
        setInterval(fetchRealPrices, 60000);  // Real API every 60s
        setInterval(updateCharts, 4000);      // Tiny updates every 4s
      },
      resize: function () {},
    };
  })();

  $(window).on("load", function () {
    tfLineChart.load();
  });

})(jQuery);
