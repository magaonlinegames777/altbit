// the coins in the swap (symbol -> price variable is symbol + "value")
var SWAP_COINS = ["btc","eth","usdt","bnb","sol","xrp","doge","ton","trx","ada","avax","wbtc"];

// per-destination markup, in %. Added to the price of the coin you swap INTO.
// ETH is 10% as you asked; others default to 0. Change any of these.
var SWAP_MARKUP = {
  eth: 10,
  btc: 0, usdt: 0, bnb: 0, sol: 0, xrp: 0,
  doge: 0, ton: 0, trx: 0, ada: 0, avax: 0, wbtc: 0
};

function priceOf(sym) {
  return window[sym + "value"];   // btcvalue, ethvalue, ...
}

// build the two dropdowns
function fillSwapSelects() {
  var opts = SWAP_COINS.map(function (c) {
    return '<option value="' + c + '">' + c.toUpperCase() + '</option>';
  }).join("");
  $("#fromCoin").html(opts).val("btc");
  $("#toCoin").html(opts).val("eth");

  
}

// USD formatting
function usd(n) {
  return "≈ $" + Number(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// the core calculation
function updateSwap() {
  var from = $("#fromCoin").val();
  var to = $("#toCoin").val();
  var sendAmount = parseFloat($("#sendAmount").val()) || 0;

  console.log('Console log: '+ from);
  
  swapper(from);
  

  var fromPrice = priceOf(from);
  var toPrice = priceOf(to);

  if (!fromPrice || !toPrice) {
    $("#swapRate").text("Loading prices...");
    return;
  }

  if (from === to) {
    $("#receiveAmount").val(sendAmount ? sendAmount : "");
    $("#sendUsd").text(usd(sendAmount * fromPrice));
    $("#receiveUsd").text(usd(sendAmount * fromPrice));
    $("#swapRate").text("Choose two different coins");
    return;
  }

  var markup = SWAP_MARKUP[to] || 0;

  // USD value of what they send
  var sendUsdValue = sendAmount * fromPrice;

  // add the bonus to the USD value, THEN convert to the receiving coin
  var receiveUsdValue = sendUsdValue * (1 + markup / 100);   // $100 -> $110
  var receiveAmount = receiveUsdValue / toPrice;

  $("#receiveAmount").val(receiveAmount ? +receiveAmount.toFixed(8) : "");

  $("#sendUsd").text(usd(sendUsdValue));          // $100.00
  $("#receiveUsd").text(usd(receiveUsdValue));    // $110.00

  // rate line
  var rate = receiveAmount / (sendAmount || 1);
  var rateText = "1 " + from.toUpperCase() + " = " + (+rate.toFixed(8)) + " " + to.toUpperCase();
  if (markup) rateText += "  (+" + markup + "% rate for 24h)";
  $("#swapRate").text(rateText);
}

$(function () {
  fillSwapSelects();

  // live update as they type or change coins
  $("#sendAmount").on("input", updateSwap);
  $("#fromCoin, #toCoin").on("change", updateSwap);

  // switch the two coins
  $("#swapSwitch").on("click", function () {
    var from = $("#fromCoin").val();
    $("#fromCoin").val($("#toCoin").val());
    $("#toCoin").val(from);

    // 
    console.log('Console from: '+ from);
    
    updateSwap();
  });

  // run once prices are ready
  getCryptoPrices(function () { updateSwap(); });

  $("#swapBtn").on("click", function () {
    var from = $("#fromCoin").val(), to = $("#toCoin").val();
    var send = parseFloat($("#sendAmount").val()) || 0;
    var receive = parseFloat($("#receiveAmount").val()) || 0;
    if (from === to || send <= 0) return;
    // ... your swap execution (update balances, write to Firestore) ...
    console.log("Swap", send, from, "->", receive, to);
  });
});