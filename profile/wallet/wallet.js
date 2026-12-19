
var swapCurrencyMain = 'btc';
var swapCurrencySecondary = 'eth';

var uID;
var uEmail;
var addressOfBTC;
$(document).ready(function() {
    addressOfBTC = 122222222;

    $('.glassLoader').removeClass('hide');

    // getCryptoPrices();
    wallerProfile  = 'wallet';

        let $myDiv = $('.droppy_structure');
        
        // Toggle div visibility when button is clicked
        $('.droppy').click(function(e) {
            console.log('sterling');
            
            e.stopPropagation(); // Prevent event bubbling
            $myDiv.toggle();
        });
        
        // Hide div when clicking anywhere outside
        $(document).click(function(e) {
            if (!$myDiv.is(e.target) && $myDiv.has(e.target).length === 0) {
                $myDiv.hide();
            }
        });
        
        // Prevent hiding when clicking inside the div itself
        $myDiv.click(function(e) {
            e.stopPropagation();
        });

        // 2026 default swapping and etc
        whichCoin2Swap('btc');
        // real time input for swapping
        $("#sending-value").on("input", function () {
        var value = $(this).val();
        console.log(value);
        calculateSendingReceiving(value);
        });

        showBalances();

        // SHOW THIS WHEN ON WALLET PAGE
        // checkIfUserIsActive();
        // openAssetsSection();
});



// 2026
var menuTradingUI = 0;
function openMenuTradingLink(){
    if (menuTradingUI == 0) {
        $('#menu-trading-bx').show();
        $('#menu-trading-symbol').text('keyboard_arrow_up');
        menuTradingUI = 1;
    }else if (menuTradingUI == 1) {
        $('#menu-trading-bx').hide();
        $('#menu-trading-symbol').text('keyboard_arrow_down');
        menuTradingUI = 0;

    }
    
}
var menuProfileUI = 0;
function openMenuProfileLink(){
    if (menuProfileUI == 0) {
        $('#menu-profile-bx').show();
        $('#menu-profile-symbol').text('keyboard_arrow_up');
        menuProfileUI = 1;
    }else if (menuProfileUI == 1) {
        $('#menu-profile-bx').hide();
        $('#menu-profile-symbol').text('keyboard_arrow_down');
        menuProfileUI = 0;

    }
    
}
function closeAllLinks(){
    $('.openerBX').hide();
    $('.mLS2').text('keyboard_arrow_down');
    menuTradingUI = 0;

}



function swapper(x){
    if (x == 'btc') {
        // swapCurrencyMain = 'btc';
        $('#deposit_coinname').text('Bitcoin BTC');
        $("#deposit_img").attr("src", "../../assets/img/coins/BTC.png");
        
        $('#withdraw_coinname').text('Bitcoin BTC');
        $("#withdraw_img").attr("src", "../../assets/img/coins/BTC.png");
        
        $('.generalBalance .gbFigure').text(btcUserBalance.toFixed(8) + ' BTC');
        $('.withdraw_section .gbFigure').text(btcUserBalance.toFixed(8) + ' BTC');
        $('#swap-main-balance').text(btcUserBalance.toFixed(8) + ' BTC');
        $('#which_coin').text('BTC');
        $("#currencySelect option:eq(1)").val("BTC").text("BTC");
        
        $('#witdraw_dropdown_li').hide();
        $('#deposit_dropdown_li').hide();

    }else if (x == 'eth') {
        // swapCurrencyMain = 'eth';
        $('#deposit_coinname').text('Ethereum ETH');
        $("#deposit_img").attr("src", "../../assets/img/coins/ETH.png");
        
        $('#withdraw_coinname').text('Ethereum ETH');
        $("#withdraw_img").attr("src", "../../assets/img/coins/ETH.png");

        $('.generalBalance .gbFigure').text(ethUserBalance.toFixed(8) + ' ETH');
        $('.withdraw_section .gbFigure').text(ethUserBalance.toFixed(8) + ' ETH');
        $('#swap-main-balance').text(ethUserBalance.toFixed(8) + ' ETH');

        $('#which_coin').text('ETH');
        $("#currencySelect option:eq(1)").val("ETH").text("ETH");


        
        $('#witdraw_dropdown_li').hide();
        $('#deposit_dropdown_li').hide();

    }else if (x == 'usdt') {
        // swapCurrencyMain = 'usdt';
        $('#deposit_coinname').text('Tether USDT');
        $("#deposit_img").attr("src", "../../assets/img/coins/USDT.png");

        $('#withdraw_coinname').text('Tether USDT');
        $("#withdraw_img").attr("src", "../../assets/img/coins/USDT.png");

        $('.generalBalance .gbFigure').text(usdtUserBalance.toFixed(8) + ' USDT');
        $('.withdraw_section .gbFigure').text(usdtUserBalance.toFixed(8) + ' USDT');
        $('#swap-main-balance').text(usdtUserBalance.toFixed(8) + ' USDT');

        $('#which_coin').text('USDT');
        $("#currencySelect option:eq(1)").val("USDT").text("USDT");

        
        $('#witdraw_dropdown_li').hide();
        $('#deposit_dropdown_li').hide();

    }else if (x == 'usdc') {
        // swapCurrencyMain = 'usdc';
        $('#deposit_coinname').text('USDCoin USDC');
        $("#deposit_img").attr("src", "../../assets/img/coins/USDC.png");

        $('#withdraw_coinname').text('USDCoin USDC');
        $("#withdraw_img").attr("src", "../../assets/img/coins/USDC.png");

        $('.generalBalance .gbFigure').text(usdcUserBalance.toFixed(8) + ' USDC');
        $('.withdraw_section .gbFigure').text(usdcUserBalance.toFixed(8) + ' USDC');
        $('#swap-main-balance').text(usdcUserBalance.toFixed(8) + ' USDC');

        $('#which_coin').text('USDC');
        $("#currencySelect option:eq(1)").val("USDC").text("USDC");

        
        $('#witdraw_dropdown_li').hide();
        $('#deposit_dropdown_li').hide();

    }else if (x == 'trx') {
        // swapCurrencyMain = 'trx';
        $('#deposit_coinname').text('Tron TRX');
        $("#deposit_img").attr("src", "../../assets/img/coins/TRX.png");

        $('#withdraw_coinname').text('Tron TRX');
        $("#withdraw_img").attr("src", "../../assets/img/coins/TRX.png");

        $('.generalBalance .gbFigure').text(trxUserBalance.toFixed(8) + ' TRX');
        $('.withdraw_section .gbFigure').text(trxUserBalance.toFixed(8) + ' TRX');
        $('#swap-main-balance').text(trxUserBalance.toFixed(8) + ' TRX');

        $('#which_coin').text('TRX');
        $("#currencySelect option:eq(1)").val("TRX").text("TRX");

        
        $('#witdraw_dropdown_li').hide();
        $('#deposit_dropdown_li').hide();

    }else if (x == 'ton') {
        // swapCurrencyMain = 'ton';
        $('#deposit_coinname').text('Toncoin TON');
        $("#deposit_img").attr("src", "../../assets/img/coins/TON.png");

        $('#withdraw_coinname').text('Toncoin TON');
        $("#withdraw_img").attr("src", "../../assets/img/coins/TON.png");

        $('.generalBalance .gbFigure').text(tonUserBalance.toFixed(8) + ' TON');
        $('.withdraw_section .gbFigure').text(tonUserBalance.toFixed(8) + ' TON');
        $('#swap-main-balance').text(tonUserBalance.toFixed(8) + ' TON');

        $('#which_coin').text('TON');
        $("#currencySelect option:eq(1)").val("TON").text("TON");

        
        $('#witdraw_dropdown_li').hide();
        $('#deposit_dropdown_li').hide();

    }else if (x == 'bnb') {
        // swapCurrencyMain = 'bnb';
        $('#deposit_coinname').text('BNB BEP-20 BNB');
        $("#deposit_img").attr("src", "../../assets/img/coins/BNB.png");

        $('#withdraw_coinname').text('BNB BEP-20 BNB');
        $("#withdraw_img").attr("src", "../../assets/img/coins/BNB.png");

        $('.generalBalance .gbFigure').text(bnbUserBalance.toFixed(8) + ' BNB');
        $('.withdraw_section .gbFigure').text(bnbUserBalance.toFixed(8) + ' BNB');
        $('#swap-main-balance').text(bnbUserBalance.toFixed(8) + ' BNB');

        $('#which_coin').text('BNB');
        $("#currencySelect option:eq(1)").val("BNB").text("BNB");

        
        $('#witdraw_dropdown_li').hide();
        $('#deposit_dropdown_li').hide();

    }else if (x == 'xrp') {
        // swapCurrencyMain = 'xrp';
        $('#deposit_coinname').text('Ripple XRP');
        $("#deposit_img").attr("src", "../../assets/img/coins/XRP.png");

        $('#withdraw_coinname').text('Ripple XRP');
        $("#withdraw_img").attr("src", "../../assets/img/coins/XRP.png");

        $('.generalBalance .gbFigure').text(xrpUserBalance.toFixed(8) + ' XRP');
        $('.withdraw_section .gbFigure').text(xrpUserBalance.toFixed(8) + ' XRP');
        $('#swap-main-balance').text(xrpUserBalance.toFixed(8) + ' XRP');

        $('#which_coin').text('XRP');
        $("#currencySelect option:eq(1)").val("XRP").text("XRP");

        
        $('#witdraw_dropdown_li').hide();
        $('#deposit_dropdown_li').hide();

    }else if (x == 'sol') {
        // swapCurrencyMain = 'sol';
        $('#deposit_coinname').text('Solana SOL');
        $("#deposit_img").attr("src", "../../assets/img/coins/SOL.png");

        $('#withdraw_coinname').text('Solana SOL');
        $("#withdraw_img").attr("src", "../../assets/img/coins/SOL.png");

        $('.generalBalance .gbFigure').text(solUserBalance.toFixed(8) + ' SOL');
        $('.withdraw_section .gbFigure').text(solUserBalance.toFixed(8) + ' SOL');
        $('#swap-main-balance').text(solUserBalance.toFixed(8) + ' SOL');

        $('#which_coin').text('SOL');
        $("#currencySelect option:eq(1)").val("SOL").text("SOL");

        
        $('#witdraw_dropdown_li').hide();
        $('#deposit_dropdown_li').hide();

    }else if (x == 'ltc') {
        // swapCurrencyMain = 'ltc';
        $('#deposit_coinname').text('Litecoin LTC');
        $("#deposit_img").attr("src", "../../assets/img/coins/LTC.png");

        $('#withdraw_coinname').text('Litecoin LTC');
        $("#withdraw_img").attr("src", "../../assets/img/coins/LTC.png");

        $('.generalBalance .gbFigure').text(ltcUserBalance.toFixed(8) + ' LTC');
        $('.withdraw_section .gbFigure').text(ltcUserBalance.toFixed(8) + ' LTC');
        $('#swap-main-balance').text(ltcUserBalance.toFixed(8) + ' LTC');

        $('#which_coin').text('LTC');
        $("#currencySelect option:eq(1)").val("LTC").text("LTC");

        
        $('#witdraw_dropdown_li').hide();
        $('#deposit_dropdown_li').hide();

    }else if (x == 'doge') {
        // swapCurrencyMain = 'doge';
        $('#deposit_coinname').text('Dogecoin DOGE');
        $("#deposit_img").attr("src", "../../assets/img/coins/DOGE.png");

        $('#withdraw_coinname').text('Dogecoin DOGE');
        $("#withdraw_img").attr("src", "../../assets/img/coins/DOGE.png");

        $('.generalBalance .gbFigure').text(dogeUserBalance.toFixed(8) + ' DOGE');
        $('.withdraw_section .gbFigure').text(dogeUserBalance.toFixed(8) + ' DOGE');
        $('#swap-main-balance').text(dogeUserBalance.toFixed(8) + ' DOGE');

        $('#which_coin').text('DOGE');
        $("#currencySelect option:eq(1)").val("DOGE").text("DOGE");

        
        $('#witdraw_dropdown_li').hide();
        $('#deposit_dropdown_li').hide();

    }else if (x == 'ada') {
        // swapCurrencyMain = 'ada';
        $('#deposit_coinname').text('Cardano ADA');
        $("#deposit_img").attr("src", "../../assets/img/coins/ADA.png");

        $('#withdraw_coinname').text('Cardano ADA');
        $("#withdraw_img").attr("src", "../../assets/img/coins/ADA.png");

        $('.generalBalance .gbFigure').text(adaUserBalance.toFixed(8) + ' ADA');
        $('.withdraw_section .gbFigure').text(adaUserBalance.toFixed(8) + ' ADA');
        $('#swap-main-balance').text(adaUserBalance.toFixed(8) + ' ADA');

        $('#which_coin').text('ADA');
        $("#currencySelect option:eq(1)").val("ADA").text("ADA");

        
        $('#witdraw_dropdown_li').hide();
        $('#deposit_dropdown_li').hide();

    }
}


function calculateSendingReceiving(newValue){
    console.log('yes'+ swapCurrencyMain);
    
    if (swapCurrencyMain == 'btc') {
        console.log('yes1--'+ swapCurrencyMain);
        // rate man
        $('#swapcurrentrate_value_1').text('1 BTC');

        // main is btc so check if secondary is eth or etc
        var mainAmount = parseFloat(newValue) || 0;

        if (swapCurrencySecondary == 'eth') {
            var rate = getRate("BTC", "ETH");
            $('#swapcurrentrate_value_2').text(rate.toFixed(6) + " ETH");
            
            // convert btc to eth
            var ethNewAmount = btcToEth(mainAmount);
            console.log(ethNewAmount);
            $('#receiving-value').val(ethNewAmount);
        }
        if (swapCurrencySecondary == 'usdt') {
            var rate = getRate("BTC", "USDT");
            $('#swapcurrentrate_value_2').text(rate.toFixed(6) + " USDT");

            console.log('here is usdt');
            
            // convert btc to eth
            // var usdtNewAmount = btcToEth(mainAmount);
            var usdtNewAmount = convertCoin(mainAmount, "BTC", "USDT");
            console.log(usdtNewAmount);
            $('#receiving-value').val(usdtNewAmount);
        } 
        if (swapCurrencySecondary == 'usdc') {
            var rate = getRate("BTC", "USDC");
            $('#swapcurrentrate_value_2').text(rate.toFixed(6) + " USDC");
            console.log('here is usdc');
            
            var NewAmount = convertCoin(mainAmount, "BTC", "USDC");
            console.log(NewAmount);
            $('#receiving-value').val(NewAmount);
        } 
        if (swapCurrencySecondary == 'trx') {
            var rate = getRate("BTC", "TRX");
            $('#swapcurrentrate_value_2').text(rate.toFixed(6) + " TRX");
            console.log('here is trx');
            
            var NewAmount = convertCoin(mainAmount, "BTC", "TRX");
            console.log(NewAmount);
            $('#receiving-value').val(NewAmount);
        } 
        if (swapCurrencySecondary == 'ton') {
            var rate = getRate("BTC", "TON");
            $('#swapcurrentrate_value_2').text(rate.toFixed(6) + " TON");
            console.log('here is ton');
            
            var NewAmount = convertCoin(mainAmount, "BTC", "TON");
            console.log(NewAmount);
            $('#receiving-value').val(NewAmount);
        } 
        if (swapCurrencySecondary == 'bnb') {
            var rate = getRate("BTC", "BNB");
            $('#swapcurrentrate_value_2').text(rate.toFixed(6) + " BNB");
            console.log('here is bnb');
            
            var NewAmount = convertCoin(mainAmount, "BTC", "BNB");
            console.log(NewAmount);
            $('#receiving-value').val(NewAmount);
        } 
        if (swapCurrencySecondary == 'xrp') {
            var rate = getRate("BTC", "XRP");
            $('#swapcurrentrate_value_2').text(rate.toFixed(6) + " XRP");
            console.log('here is xrp');
            
            var NewAmount = convertCoin(mainAmount, "BTC", "XRP");
            console.log(NewAmount);
            $('#receiving-value').val(NewAmount);
        } 
        if (swapCurrencySecondary == 'sol') {
            var rate = getRate("BTC", "SOL");
            $('#swapcurrentrate_value_2').text(rate.toFixed(6) + " SOL");
            console.log('here is sol');
            
            var NewAmount = convertCoin(mainAmount, "BTC", "SOL");
            console.log(NewAmount);
            $('#receiving-value').val(NewAmount);
        } 
        if (swapCurrencySecondary == 'ltc') {
            var rate = getRate("BTC", "LTC");
            $('#swapcurrentrate_value_2').text(rate.toFixed(6) + " LTC");
            console.log('here is ltc');
            
            var NewAmount = convertCoin(mainAmount, "BTC", "LTC");
            console.log(NewAmount);
            $('#receiving-value').val(NewAmount);
        } 
        if (swapCurrencySecondary == 'doge') {
            console.log('here is doge');
            
            var NewAmount = convertCoin(mainAmount, "BTC", "DOGE");
            console.log(NewAmount);
            $('#receiving-value').val(NewAmount);
        } 
        if (swapCurrencySecondary == 'ada') {
            console.log('here is ada');
            
            var NewAmount = convertCoin(mainAmount, "BTC", "ADA");
            console.log(NewAmount);
            $('#receiving-value').val(NewAmount);
        } 
        
    }
    // var sendingVal = $().val
}

function userProfile(){
    $('.userBalance').text(balanceOfUser);
}

// 2026 select which crypto to swap
function whichCoin2Swap(x){
        // console.log('gg is now');

    if (x == 'btc') {
        swapCurrencyMain = 'btc';
        $('#swapMain-lbl').text('Bitcoin BTC');
        $("#main-coin-img").attr("src", "../../assets/img/coins/BTC.png");

        $('#swap-main-balance').text(btcUserBalance);
        $('#swap_droppystructure_1').hide();
        $('#swapcurrentrate_value').text('0%');

    }else if (x == 'eth') {
        swapCurrencyMain = 'eth';
        
        $('#swapMain-lbl').text('Ethereum ETH');
        $("#main-coin-img").attr("src", "../../assets/img/coins/ETH.png");

        $('#swap-main-balance').text(ethUserBalance);
        $('#swap_droppystructure_1').hide();
        $('#swapcurrentrate_value').text('10%');

    }else if (x == 'usdt') {
        swapCurrencyMain = 'usdt';

        $('#swapMain-lbl').text('Tether USDT');
        $("#main-coin-img").attr("src", "../../assets/img/coins/USDT.png");

        $('#swap-main-balance').text(usdtUserBalance);
        $('#swap_droppystructure_1').hide();
        $('#swapcurrentrate_value').text('0%');

    }else if (x == 'usdc') {
        swapCurrencyMain = 'usdc';

        $('#swapMain-lbl').text('USDCoin USDC');
        $("#main-coin-img").attr("src", "../../assets/img/coins/USDC.png");

        $('#swap-main-balance').text(usdcUserBalance);
        $('#swap_droppystructure_1').hide();
        $('#swapcurrentrate_value').text('0%');

    }else if (x == 'trx') {
        swapCurrencyMain = 'trx';

        $('#swapMain-lbl').text('Tron TRX');
        $("#main-coin-img").attr("src", "../../assets/img/coins/TRX.png");

        $('#swap-main-balance').text(trxUserBalance);
        $('#swap_droppystructure_1').hide();
        $('#swapcurrentrate_value').text('0%');

    }else if (x == 'ton') {
        swapCurrencyMain = 'ton';

        $('#swapMain-lbl').text('Toncoin TON');
        $("#main-coin-img").attr("src", "../../assets/img/coins/TON.png");

        $('#swap-main-balance').text(tonUserBalance);
        $('#swap_droppystructure_1').hide();
        $('#swapcurrentrate_value').text('0%');

    }else if (x == 'bnb') {
        swapCurrencyMain = 'bnb';

        $('#swapMain-lbl').text('BNB BEP-20 BNB');
        $("#main-coin-img").attr("src", "../../assets/img/coins/BNB.png");

        $('#swap-main-balance').text(bnbUserBalance);
        $('#swap_droppystructure_1').hide();
        $('#swapcurrentrate_value').text('0%');

    }else if (x == 'xrp') {
        swapCurrencyMain = 'xrp';

        $('#swapMain-lbl').text('Ripple XRP');
        $("#main-coin-img").attr("src", "../../assets/img/coins/XRP.png");

        $('#swap-main-balance').text(xrpUserBalance);
        $('#swap_droppystructure_1').hide();
        $('#swapcurrentrate_value').text('0%');

    }else if (x == 'sol') {
        swapCurrencyMain = 'sol';

        $('#swapMain-lbl').text('Solana SOL');
        $("#main-coin-img").attr("src", "../../assets/img/coins/SOL.png");

        $('#swap-main-balance').text(solUserBalance);
        $('#swap_droppystructure_1').hide();
        $('#swapcurrentrate_value').text('0%');

    }else if (x == 'ltc') {
        swapCurrencyMain = 'ltc';

        $('#swapMain-lbl').text('Litecoin LTC');
        $("#main-coin-img").attr("src", "../../assets/img/coins/LTC.png");

        $('#swap-main-balance').text(ltcUserBalance);
        $('#swap_droppystructure_1').hide();
        $('#swapcurrentrate_value').text('0%');

    }else if (x == 'doge') {
        swapCurrencyMain = 'doge';

        $('#swapMain-lbl').text('Dogecoin DOGE');
        $("#main-coin-img").attr("src", "../../assets/img/coins/DOGE.png");

        $('#swap-main-balance').text(dogeUserBalance);
        $('#swap_droppystructure_1').hide();
        $('#swapcurrentrate_value').text('0%');

    }else if (x == 'ada') {
        swapCurrencyMain = 'ada';

        $('#swapMain-lbl').text('Cardano ADA');
        $("#main-coin-img").attr("src", "../../assets/img/coins/ADA.png");

        $('#swap-main-balance').text(adaUserBalance);
        $('#swap_droppystructure_1').hide();
        $('#swapcurrentrate_value').text('0%');

    }
}

function whichCoin2Swap_secondary(x){
        // console.log('gg2 is now');

    if (x == 'btc') {
        swapCurrencySecondary = 'btc';
        $('#swapSecondary-lbl').text('Bitcoin BTC');
        $("#secondary-coin-img").attr("src", "../../assets/img/coins/BTC.png");

        $('#swap-secondary-balance').text(btcUserBalance);
        $('#swap_droppystructure_2').hide();
        $('#swapcurrentrate_value').text('0%');


    }else if (x == 'eth') {
        swapCurrencySecondary = 'eth';
        
        $('#swapSecondary-lbl').text('Ethereum ETH');
        $("#secondary-coin-img").attr("src", "../../assets/img/coins/ETH.png");

        $('#swap-secondary-balance').text(ethUserBalance);
        $('#swap_droppystructure_2').hide();
        $('#swapcurrentrate_value').text('10%');
        

    }else if (x == 'usdt') {
        swapCurrencySecondary = 'usdt';

        $('#swapSecondary-lbl').text('Tether USDT');
        $("#secondary-coin-img").attr("src", "../../assets/img/coins/USDT.png");

        $('#swap-secondary-balance').text(usdtUserBalance);
        $('#swap_droppystructure_2').hide();
        $('#swapcurrentrate_value').text('0%');

    }else if (x == 'usdc') {
        swapCurrencySecondary = 'usdc';

        $('#swapSecondary-lbl').text('USDCoin USDC');
        $("#secondary-coin-img").attr("src", "../../assets/img/coins/USDC.png");

        $('#swap-secondary-balance').text(usdcUserBalance);
        $('#swap_droppystructure_2').hide();
        $('#swapcurrentrate_value').text('0%');

    }else if (x == 'trx') {
        swapCurrencySecondary = 'trx';

        $('#swapSecondary-lbl').text('Tron TRX');
        $("#secondary-coin-img").attr("src", "../../assets/img/coins/TRX.png");

        $('#swap-secondary-balance').text(trxUserBalance);
        $('#swap_droppystructure_2').hide();
        $('#swapcurrentrate_value').text('0%');

    }else if (x == 'ton') {
        swapCurrencySecondary = 'ton';

        $('#swapSecondary-lbl').text('Toncoin TON');
        $("#secondary-coin-img").attr("src", "../../assets/img/coins/TON.png");

        $('#swap-secondary-balance').text(tonUserBalance);
        $('#swap_droppystructure_2').hide();
        $('#swapcurrentrate_value').text('0%');

    }else if (x == 'BNB') {
        swapCurrencySecondary = 'bnb';

        $('#swapSecondary-lbl').text('BNB BEP-20 BNB');
        $("#secondary-coin-img").attr("src", "../../assets/img/coins/BNB.png");

        $('#swap-secondary-balance').text(bnbUserBalance);
        $('#swap_droppystructure_2').hide();
        $('#swapcurrentrate_value').text('0%');

    }else if (x == 'xrp') {
        swapCurrencySecondary = 'xrp';

        $('#swapSecondary-lbl').text('Ripple XRP');
        $("#secondary-coin-img").attr("src", "../../assets/img/coins/XRP.png");

        $('#swap-secondary-balance').text(xrpUserBalance);
        $('#swap_droppystructure_2').hide();
        $('#swapcurrentrate_value').text('0%');

    }else if (x == 'sol') {
        swapCurrencySecondary = 'sol';

        $('#swapSecondary-lbl').text('Solana SOL');
        $("#secondary-coin-img").attr("src", "../../assets/img/coins/SOL.png");

        $('#swap-secondary-balance').text(solUserBalance);
        $('#swap_droppystructure_2').hide();
        $('#swapcurrentrate_value').text('0%');

    }else if (x == 'ltc') {
        swapCurrencySecondary = 'ltc';

        $('#swapSecondary-lbl').text('Litecoin LTC');
        $("#secondary-coin-img").attr("src", "../../assets/img/coins/LTC.png");

        $('#swap-secondary-balance').text(ltcUserBalance);
        $('#swap_droppystructure_2').hide();
        $('#swapcurrentrate_value').text('0%');

    }else if (x == 'doge') {
        swapCurrencySecondary = 'doge';

        $('#swapSecondary-lbl').text('Dogecoin DOGE');
        $("#secondary-coin-img").attr("src", "../../assets/img/coins/USDT.png");

        $('#swap-secondary-balance').text(dogeUserBalance);
        $('#swap_droppystructure_2').hide();
        $('#swapcurrentrate_value').text('0%');

    }else if (x == 'ada') {
        swapCurrencySecondary = 'ada';

        $('#swapSecondary-lbl').text('Cardano ADA');
        $("#secondary-coin-img").attr("src", "../../assets/img/coins/ADA.png");

        $('#swap-secondary-balance').text(adaUserBalance);
        $('#swap_droppystructure_2').hide();
        $('#swapcurrentrate_value').text('0%');

    }
}




// IF USER IS NOT ACTIVE THEN 
function useractivityWallet(){
    if (userSignedIn == 0) {
        console.log('Going back to sign in');


        //2026 hidden 
        location.href = '../../signin/'
    }
}

// 2026
function openMarketSection(){
    $('.allSection').addClass('hide');
    $('.market_section ').removeClass('hide');
    closeMenu();
    setTimeout(() => {
        
    }, 1200);
}
// end of 2026
function openAssetsSection(){
    $('.allSection').addClass('hide');
    // $('.allSection').addClass('hide');
    $('.assets_overview_section ').removeClass('hide');

    setTimeout(() => {
        
    }, 1200);
}
function openDepositSection(){
    $('.allSection').addClass('hide');
    $('.deposit_section').removeClass('hide');
    $('.depositADDYBTN').removeClass('hide');
    closeMenu();

    swapper('btc');


    setTimeout(() => {
        
    }, 1200);
}

function openWithdrawSection(){
    $('.allSection').addClass('hide');
    $('.withdraw_section').removeClass('hide');

    closeMenu();
    swapper('btc');

    setTimeout(() => {
        
    }, 1200);
}

function openTransferSection(){
    $('.allSection').addClass('hide');
    $('.transfer_section').removeClass('hide');

    swapper('btc');


    setTimeout(() => {
        
    }, 1200);
}

function openSwapSection(){
    $('.allSection').addClass('hide');
    $('.swap_section').removeClass('hide');

    get_balance();
    closeMenu();

    setTimeout(() => {
        
    }, 1200);
}

function openPersonalInformation(){
    $('.allSection').addClass('hide');
    $('.transfer_section').removeClass('hide');

    openSettings();
    openProfile();
}

function openChangePassword(){
    $('.allSection').addClass('hide');
    $('.transfer_section').removeClass('hide');

    openSettings();
    openPassword();
}

// droppy structure
function openDepositDroppy(){
    $('.deposit_section .droppy_structure ').show();
}

// history

function openHistory(){
    GETHISTORY();
    $('.allSection').addClass('hide');
    $('.records_section').removeClass('hide');

    $('.menuprofileContents').hide();
    $('.mhistoryContents').hide();
    $('#menu_history_btn').removeClass('colorOrange');
    $('#menu_history_btn i').removeClass('menu_selected');

    if (window.matchMedia("(max-width: 1207px)").matches) {
    // screen is 1207px wide or less — do something
    closeMenu();
    } else {
    // wider than 1207px
    }

    // $('.records_section').text('History - All Transactions');
}

function moveToSignIn(){
          location.href = '../../signin';
}


// 2026 REQUEST WITHDRAWAL
var actualAmount, actualAddress,actualCoin, balanceOfPerson;
function requestWithdrawal(){
    var addressWithdraw = $('#withdrawal_address').val().trim();
    actualAddress = addressWithdraw;
    var amountWithdraw = $('#withdrawal_amount').val().trim();

    if (addressWithdraw && amountWithdraw != '') {
        $('.glassLoader').removeClass('hide');
        // check if balance for whichever coin selected is enough
        checkBalances();

        // get_withdrawal_amount(which_coin,addressWithdraw,amountWithdraw);
        // showConfirm(amountWithdraw, addressWithdraw, '0');

        
        
    }else{
        $('.withdraw_section .errorMessage p')
        .text('Input values are not correct.');
        clearError();

    }
}

// BALANCES CHECKER
function checkBalances(){
    $('.glassLoader').addClass('hide');
    var which_coin = $("#currencySelect option:eq(1)").val();
        actualCoin = which_coin;
    var amountWithdraw = $('#withdrawal_amount').val().trim();
    amountWithdraw = parseFloat(amountWithdraw);


    var intAmount;

    var currency = $("#currencySelect").val(); // "USD" or "BTC" or etc
   
    if (currency == 'USD') {
        var withdrawAmountCOIN = usdToCoin(amountWithdraw,which_coin).toFixed(8);
        if (which_coin == 'BTC') {
            if (withdrawAmountCOIN > parseFloat(btcUserBalance)) {
                // block withdrawal
                blockwithdrawal();
                intAmount = parseFloat(btcUserBalance);
                // alert('Amount to withdraw is greater '+ withdrawAmountCOIN + '> '+ intAmount);
            }else{
                var resultBalance = parseFloat(btcUserBalance) - withdrawAmountCOIN;
                balanceOfPerson = resultBalance;
                
                // alert('Amount to withdraw is lesser '+ withdrawAmountCOIN + '<< Balance -> '+ intAmount);
                //show confirm, allow withdrawal , updatebalance
                showConfirm(withdrawAmountCOIN,actualAddress,'0');

            }
        }
        if (which_coin == 'ETH') {
            if (withdrawAmountCOIN > parseFloat(ethUserBalance)) {
                // block withdrawal
                blockwithdrawal();
                intAmount = parseFloat(ethUserBalance);
                // alert('Amount to withdraw is greater '+ withdrawAmountCOIN + '> '+ intAmount);
            }else{
                var resultBalance = parseFloat(ethUserBalance) - withdrawAmountCOIN;
                balanceOfPerson = resultBalance;
                
                // alert('Amount to withdraw is lesser '+ withdrawAmountCOIN + '<< Balance -> '+ intAmount);
                //show confirm, allow withdrawal , updatebalance
                showConfirm(withdrawAmountCOIN,actualAddress,'0');
            }
        }
        if (which_coin == 'USDT') {
            if (withdrawAmountCOIN > parseFloat(usdtUserBalance)) {
                // block withdrawal
                blockwithdrawal();
                intAmount = parseFloat(usdtUserBalance);
                // alert('Amount to withdraw is greater '+ withdrawAmountCOIN + '> '+ intAmount);
            }else{
                var resultBalance = parseFloat(usdtUserBalance) - withdrawAmountCOIN;
                balanceOfPerson = resultBalance;
                
                // alert('Amount to withdraw is lesser '+ withdrawAmountCOIN + '<< Balance -> '+ intAmount);
                //show confirm, allow withdrawal , updatebalance
                showConfirm(withdrawAmountCOIN,actualAddress,'0');
            }
        }
        if (which_coin == 'BNB') {
            if (withdrawAmountCOIN > parseFloat(bnbUserBalance)) {
                // block withdrawal
                blockwithdrawal();
                intAmount = parseFloat(bnbUserBalance);
                // alert('Amount to withdraw is greater '+ withdrawAmountCOIN + '> '+ intAmount);
            }else{
                var resultBalance = parseFloat(bnbUserBalance) - withdrawAmountCOIN;
                balanceOfPerson = resultBalance;
                
                // alert('Amount to withdraw is lesser '+ withdrawAmountCOIN + '<< Balance -> '+ intAmount);
                //show confirm, allow withdrawal , updatebalance
                showConfirm(withdrawAmountCOIN,actualAddress,'0');
            }
        }
        if (which_coin == 'SOL') {
            if (withdrawAmountCOIN > parseFloat(solUserBalance)) {
                // block withdrawal
                blockwithdrawal();
                intAmount = parseFloat(solUserBalance);
                // alert('Amount to withdraw is greater '+ withdrawAmountCOIN + '> '+ intAmount);
            }else{
                var resultBalance = parseFloat(solUserBalance) - withdrawAmountCOIN;
                balanceOfPerson = resultBalance;
                
                // alert('Amount to withdraw is lesser '+ withdrawAmountCOIN + '<< Balance -> '+ intAmount);
                //show confirm, allow withdrawal , updatebalance
                showConfirm(withdrawAmountCOIN,actualAddress,'0');
            }
        }
        if (which_coin == 'XRP') {
            if (withdrawAmountCOIN > parseFloat(xrpUserBalance)) {
                // block withdrawal
                blockwithdrawal();
                intAmount = parseFloat(xrpUserBalance);
                // alert('Amount to withdraw is greater '+ withdrawAmountCOIN + '> '+ intAmount);
            }else{
                var resultBalance = parseFloat(xrpUserBalance) - withdrawAmountCOIN;
                balanceOfPerson = resultBalance;
                
                // alert('Amount to withdraw is lesser '+ withdrawAmountCOIN + '<< Balance -> '+ intAmount);
                //show confirm, allow withdrawal , updatebalance
                showConfirm(withdrawAmountCOIN,actualAddress,'0');
            }
        }
        if (which_coin == 'DOGE') {
            if (withdrawAmountCOIN > parseFloat(dogeUserBalance)) {
                // block withdrawal
                blockwithdrawal();
                intAmount = parseFloat(dogeUserBalance);
                // alert('Amount to withdraw is greater '+ withdrawAmountCOIN + '> '+ intAmount);
            }else{
                var resultBalance = parseFloat(dogeUserBalance) - withdrawAmountCOIN;
                balanceOfPerson = resultBalance;
                
                // alert('Amount to withdraw is lesser '+ withdrawAmountCOIN + '<< Balance -> '+ intAmount);
                //show confirm, allow withdrawal , updatebalance
                showConfirm(withdrawAmountCOIN,actualAddress,'0');
            }
        }
        if (which_coin == 'TON') {
            if (withdrawAmountCOIN > parseFloat(tonUserBalance)) {
                // block withdrawal
                blockwithdrawal();
                intAmount = parseFloat(tonUserBalance);
                // alert('Amount to withdraw is greater '+ withdrawAmountCOIN + '> '+ intAmount);
            }else{
                var resultBalance = parseFloat(tonUserBalance) - withdrawAmountCOIN;
                balanceOfPerson = resultBalance;
                
                // alert('Amount to withdraw is lesser '+ withdrawAmountCOIN + '<< Balance -> '+ intAmount);
                //show confirm, allow withdrawal , updatebalance
                showConfirm(withdrawAmountCOIN,actualAddress,'0');
            }
        }
        if (which_coin == 'TRX') {
            if (withdrawAmountCOIN > parseFloat(trxUserBalance)) {
                // block withdrawal
                blockwithdrawal();
                intAmount = parseFloat(trxUserBalance);
                // alert('Amount to withdraw is greater '+ withdrawAmountCOIN + '> '+ intAmount);
            }else{
                var resultBalance = parseFloat(trxUserBalance) - withdrawAmountCOIN;
                balanceOfPerson = resultBalance;
                
                // alert('Amount to withdraw is lesser '+ withdrawAmountCOIN + '<< Balance -> '+ intAmount);
                //show confirm, allow withdrawal , updatebalance
                showConfirm(withdrawAmountCOIN,actualAddress,'0');
            }
        }
        if (which_coin == 'ADA') {
            if (withdrawAmountCOIN > parseFloat(adaUserBalance)) {
                // block withdrawal
                blockwithdrawal();
                intAmount = parseFloat(adaUserBalance);
                // alert('Amount to withdraw is greater '+ withdrawAmountCOIN + '> '+ intAmount);
            }else{
                var resultBalance = parseFloat(adaUserBalance) - withdrawAmountCOIN;
                balanceOfPerson = resultBalance;
                
                // alert('Amount to withdraw is lesser '+ withdrawAmountCOIN + '<< Balance -> '+ intAmount);
                //show confirm, allow withdrawal , updatebalance
                showConfirm(withdrawAmountCOIN,actualAddress,'0');
            }
        }
        if (which_coin == 'AVAX') {
            if (withdrawAmountCOIN > parseFloat(avaxUserBalance)) {
                // block withdrawal
                blockwithdrawal();
                intAmount = parseFloat(avaxUserBalance);
                // alert('Amount to withdraw is greater '+ withdrawAmountCOIN + '> '+ intAmount);
            }else{
                var resultBalance = parseFloat(avaxUserBalance) - withdrawAmountCOIN;
                balanceOfPerson = resultBalance;
                
                // alert('Amount to withdraw is lesser '+ withdrawAmountCOIN + '<< Balance -> '+ intAmount);
                //show confirm, allow withdrawal , updatebalance
                showConfirm(withdrawAmountCOIN,actualAddress,'0');
            }
        }
        if (which_coin == 'WBTC') {
            if (withdrawAmountCOIN > parseFloat(wbtcUserBalance)) {
                // block withdrawal
                blockwithdrawal();
                intAmount = parseFloat(wbtcUserBalance);
                // alert('Amount to withdraw is greater '+ withdrawAmountCOIN + '> '+ intAmount);
            }else{
                var resultBalance = parseFloat(wbtcUserBalance) - withdrawAmountCOIN;
                balanceOfPerson = resultBalance;
                
                // alert('Amount to withdraw is lesser '+ withdrawAmountCOIN + '<< Balance -> '+ intAmount);
                //show confirm, allow withdrawal , updatebalance
                showConfirm(withdrawAmountCOIN,actualAddress,'0');
            }
        }
    }else{
        // which coin to withdraw
        var withdrawAmountCOIN = amountWithdraw;
        if (which_coin == 'BTC') {
            if (withdrawAmountCOIN > parseFloat(btcUserBalance)) {
                // block withdrawal
                blockwithdrawal();
            }else{
                var resultBalance = parseFloat(btcUserBalance) - withdrawAmountCOIN;
                balanceOfPerson = resultBalance;
               
                showConfirm(withdrawAmountCOIN,actualAddress,'0');
            }   
        }
        if (which_coin == 'ETH') {
            if (withdrawAmountCOIN > parseFloat(ethUserBalance)) {
                // block withdrawal
                blockwithdrawal();
            }else{
                var resultBalance = parseFloat(ethUserBalance) - withdrawAmountCOIN;
                balanceOfPerson = resultBalance;
               
                showConfirm(withdrawAmountCOIN,actualAddress,'0');
            }   
        }
        if (which_coin == 'USDT') {
            if (withdrawAmountCOIN > parseFloat(usdtUserBalance)) {
                // block withdrawal
                blockwithdrawal();
            }else{
                var resultBalance = parseFloat(usdtUserBalance) - withdrawAmountCOIN;
                balanceOfPerson = resultBalance;
               
                showConfirm(withdrawAmountCOIN,actualAddress,'0');
            }   
        }
        if (which_coin == 'BNB') {
            if (withdrawAmountCOIN > parseFloat(bnbUserBalance)) {
                // block withdrawal
                blockwithdrawal();
            }else{
                var resultBalance = parseFloat(bnbUserBalance) - withdrawAmountCOIN;
                balanceOfPerson = resultBalance;
               
                showConfirm(withdrawAmountCOIN,actualAddress,'0');
            }   
        }
        if (which_coin == 'SOL') {
            if (withdrawAmountCOIN > parseFloat(solUserBalance)) {
                // block withdrawal
                blockwithdrawal();
            }else{
                var resultBalance = parseFloat(solUserBalance) - withdrawAmountCOIN;
                balanceOfPerson = resultBalance;
               
                showConfirm(withdrawAmountCOIN,actualAddress,'0');
            }   
        }
        if (which_coin == 'XRP') {
            if (withdrawAmountCOIN > parseFloat(xrpUserBalance)) {
                // block withdrawal
                blockwithdrawal();
            }else{
                var resultBalance = parseFloat(xrpUserBalance) - withdrawAmountCOIN;
                balanceOfPerson = resultBalance;
               
                showConfirm(withdrawAmountCOIN,actualAddress,'0');
            }   
        }
        if (which_coin == 'DOGE') {
            if (withdrawAmountCOIN > parseFloat(dogeUserBalance)) {
                // block withdrawal
                blockwithdrawal();
            }else{
                var resultBalance = parseFloat(dogeUserBalance) - withdrawAmountCOIN;
                balanceOfPerson = resultBalance;
               
                showConfirm(withdrawAmountCOIN,actualAddress,'0');
            }   
        }
        if (which_coin == 'TON') {
            if (withdrawAmountCOIN > parseFloat(tonUserBalance)) {
                // block withdrawal
                blockwithdrawal();
            }else{
                var resultBalance = parseFloat(tonUserBalance) - withdrawAmountCOIN;
                balanceOfPerson = resultBalance;
               
                showConfirm(withdrawAmountCOIN,actualAddress,'0');
            }   
        }
        if (which_coin == 'TRX') {
            if (withdrawAmountCOIN > parseFloat(trxUserBalance)) {
                // block withdrawal
                blockwithdrawal();
            }else{
                var resultBalance = parseFloat(trxUserBalance) - withdrawAmountCOIN;
                balanceOfPerson = resultBalance;
               
                showConfirm(withdrawAmountCOIN,actualAddress,'0');
            }   
        }
        if (which_coin == 'ADA') {
            if (withdrawAmountCOIN > parseFloat(adaUserBalance)) {
                // block withdrawal
                blockwithdrawal();
            }else{
                var resultBalance = parseFloat(adaUserBalance) - withdrawAmountCOIN;
                balanceOfPerson = resultBalance;
               
                showConfirm(withdrawAmountCOIN,actualAddress,'0');
            }   
        }
        if (which_coin == 'AVAX') {
            if (withdrawAmountCOIN > parseFloat(avaxUserBalance)) {
                // block withdrawal
                blockwithdrawal();
            }else{
                var resultBalance = parseFloat(avaxUserBalance) - withdrawAmountCOIN;
                balanceOfPerson = resultBalance;
               
                showConfirm(withdrawAmountCOIN,actualAddress,'0');
            }   
        }
        if (which_coin == 'WBTC') {
            if (withdrawAmountCOIN > parseFloat(wbtcUserBalance)) {
                // block withdrawal
                blockwithdrawal();
            }else{
                var resultBalance = parseFloat(wbtcUserBalance) - withdrawAmountCOIN;
                balanceOfPerson = resultBalance;
               
                showConfirm(withdrawAmountCOIN,actualAddress,'0');
            }   
        }
        if (which_coin == 'USDC') {
            if (withdrawAmountCOIN > parseFloat(usdcUserBalance)) {
                // block withdrawal
                blockwithdrawal();
            }else{
                var resultBalance = parseFloat(usdcUserBalance) - withdrawAmountCOIN;
                balanceOfPerson = resultBalance;
               
                showConfirm(withdrawAmountCOIN,actualAddress,'0');
            }   
        }

    }

}
function blockwithdrawal(){
    $('#withdraw_section .errorMessage p').text('You have insufficient balance to complete this withdrawal');
    $('#withdraw_section .amount-field').addClass('insufficientBalance');
    clearError();
    setTimeout(() => {
    $('#withdraw_section .amount-field').removeClass('insufficientBalance');
    }, 8888);
}
function ALLOWWITHDRAWAL(fieldName, valueString) {
  var db = firebase.firestore();
  var fldName = fieldName.trim().toLowerCase() + "-Balance";
  
  var updateData = {};
  updateData[fldName] = balanceOfPerson;   // sets key to "btc-Balance", etc.

  db.collection("balances").doc(uID).update(updateData)
    .then(function () {
      console.log("balance updated");
      ADD2HISTORY(actualAddress,actualAmount,actualCoin);
    })
    .catch(function (err) {
      console.log("Update failed:", err.code, err.message);
      $('.glassLoader').addClass('hide');

    });
}


// CONFIRM TRANSACTION
// Call this to show the confirmation with the user's details
function showConfirm(amount, address, fee) {
  $('.glassLoader').addClass('hide');

  actualAddress = address;
  actualAmount = amount;
  //actualCoin = $("#currenwcySelect").val();


  console.log('actual coin = '+actualCoin);
  


  $("#confirmAmount").text(amount);
  $("#confirmAddress").text(address);
  $("#confirmFee").text(fee || "—");
  $("#confirmOverlay").addClass("show");
}

function hideConfirm() {
  $("#confirmOverlay").removeClass("show");
}

// Cancel just closes it
$("#cancelBtn").on("click", hideConfirm);

// Clicking the dark background also cancels
$("#confirmOverlay").on("click", function (e) {
  if (e.target === this) hideConfirm();
});

// CONFIRM TRANSACTION
$("#confirmBtn").on("click", function () {
  hideConfirm();
  $('.glassLoader').removeClass('hide');
  // ... send the transaction here ...
 
  ALLOWWITHDRAWAL(actualCoin,actualAmount);
//   ADD2HISTORY(actualAddress,actualAmount,actualCoin);
});

// END OF CONFIRM TRANSCATION

function convertAmount(){
    var amountUSD = $('#withdrawal_amount').val().trim();
    var intAmount = parseInt(amountUSD, 10);
    console.log(intAmount);
    
    var which_coin = $("#currencySelect").val();

    var currency = $("#currencySelect").val(); // "USD" or "BTC" or etc

    getCryptoPrices(function () {
        if (currency ==  'USD') {
            console.log('we are here usd');
            $('#withdrawal_amount').val(intAmount);
          
        }
        if (currency ==  'BTC') {
            console.log('we are here');
            $('#withdrawal_amount').val(usdToCoin(intAmount, which_coin).toFixed(8));
          
        }
        if (currency ==  'ETH') {
            console.log('we are here');
            $('#withdrawal_amount').val(usdToCoin(intAmount, which_coin).toFixed(8));
          
        }
        if (currency ==  'USDT') {
            console.log('we are here');
            $('#withdrawal_amount').val(usdToCoin(intAmount, which_coin).toFixed(8));
          
        }
        if (currency ==  'BNB') {
            console.log('we are here');
            $('#withdrawal_amount').val(usdToCoin(intAmount, which_coin).toFixed(8));
          
        }
        if (currency ==  'SOL') {
            console.log('we are here');
            $('#withdrawal_amount').val(usdToCoin(intAmount, which_coin).toFixed(8));
          
        }
        if (currency ==  'XRP') {
            console.log('we are here');
            $('#withdrawal_amount').val(usdToCoin(intAmount, which_coin).toFixed(8));
          
        }
        if (currency ==  'DOGE') {
            console.log('we are here');
            $('#withdrawal_amount').val(usdToCoin(intAmount, which_coin).toFixed(8));
          
        }
        if (currency ==  'TON') {
            console.log('we are here');
            $('#withdrawal_amount').val(usdToCoin(intAmount, which_coin).toFixed(8));
          
        }
        if (currency ==  'TRX') {
            console.log('we are here');
            $('#withdrawal_amount').val(usdToCoin(intAmount, which_coin).toFixed(8));
          
        }
        if (currency ==  'ADA') {
            console.log('we are here');
            $('#withdrawal_amount').val(usdToCoin(intAmount, which_coin).toFixed(8));
          
        }
        if (currency ==  'AVAX') {
            console.log('we are here');
            $('#withdrawal_amount').val(usdToCoin(intAmount, which_coin).toFixed(8));
          
        }
        if (currency ==  'WBTC') {
            console.log('we are here');
            $('#withdrawal_amount').val(usdToCoin(intAmount, which_coin).toFixed(8));
          
        }
        if (currency ==  'USDC') {
            console.log('we are here');
            $('#withdrawal_amount').val(usdToCoin(intAmount, which_coin).toFixed(8));
          
        }
        
    });

    // if (currency === "BTC") {
    //     // ...

    // } else {
    //     // ...
    // }

    

}

// function get_withdrawal_amount(x, coinAddy, amount){
//     getCryptoPrices(function () {
//     console.log("$100 = " + usdToCoin(100, "BTC").toFixed(8) + " BTC");
//     var intAmount = parseInt(amount, 10);

//         if (x == 'USD') {
//             alert('USD' + coinAmount, coinAddy);
            
//         }else if (x == 'BTC') {
//             var coinAmount = usdToCoin(intAmount, x);
//             alert('BTC' + coinAmount, coinAddy);
            
//         }else if (x == 'ETH') {
            
//         }else if (x == 'SOL') {
            
//         }else{

//         }
//     });
    
// }
function ADD2HISTORY(coinAddress, coinAmount, whichCoin){
    // Add a new document 
    var db = firebase.firestore();
    db.collection("HISTORY").add({
        id: uID,
        email: userEmail,
        whichcoin: whichCoin,
        address: coinAddress,
        amount: coinAmount,
        type: 'withdrawal',
        status: "pending",
        createdAt: firebase.firestore.FieldValue.serverTimestamp()
    })
    .then((docRef) => {
        console.log("Document written with ID: ", docRef.id);
        $('.glassLoader').addClass('hide');
        openHistory();

    })
    .catch((error) => {
        console.error("Error adding document: ", error);
        $('.glassLoader').addClass('hide');
        $('.withdraw_section .errorMessage p')
        .text('Your transaction failed to withdraw due to technical issues. Try again later.');
        clearError();
    });
}

function GETBALANCES(x){
    var docRef = db.collection("balances").doc(x);
    docRef.get().then((doc) => {
        if (doc.exists) {
            var data = doc.data();
            console.log("Document data:", doc.data());
            // alert(btcUserBalance);
            btcUserBalance = parseFloat( data["btc-Balance"]);

            // btcUserBalance = doc.data().btc-Balance;
            ethUserBalance = parseFloat( data["eth-Balance"]);
            usdtUserBalance = parseFloat( data["usdt-Balance"]);
            usdcUserBalance = parseFloat( data["usdc-Balance"]);
            trxUserBalance = parseFloat( data["trx-Balance"]);
            tonUserBalance = parseFloat( data["ton-Balance"]);
            bnbUserBalance = parseFloat( data["bnb-Balance"]);
            xrpUserBalance = parseFloat( data["xrp-Balance"]);
            solUserBalance = parseFloat( data["sol-Balance"]);
            ltcUserBalance = parseFloat( data["ltc-Balance"]);
            dogeUserBalance = parseFloat( data["doge-Balance"]);
            adaUserBalance = parseFloat( data["ada-Balance"]);
            avaxUserBalance = parseFloat( data["avax-Balance"]);
            wbtcUserBalance = parseFloat( data["wbtc-Balance"]);

            // alert(btcUserBalance);
            populateBalances();
            

        } else {
            // doc.data() will be undefined in this case
            console.log("No such document!");
        }
    }).catch((error) => {
        console.log("Error getting document:", error);
        // either show pop up saying that couldnt fetch data due to network issues 
    });
}
function populateBalances(){
    userIsActive();
    GETEMAIL();
    
    // btcusd      
    $('.BTC-BALANCE').text(btcUserBalance.toFixed(8));
    var btcUSDValue = btcUserBalance * btcvalue;
    btcUSDValue = btcUSDValue.toFixed(2);
    $('.BTCUSD-BALANCE').text(formatDollar(btcUSDValue));

    //ethusd 
    $('.ETH-BALANCE').text(ethUserBalance.toFixed(8));
    var ethUSDValue = ethUserBalance * ethvalue;
    ethUSDValue = ethUSDValue.toFixed(2);
    $('.ETHUSD-BALANCE').text(formatDollar(ethUSDValue));

    //usdtusd 
    $('.USDT-BALANCE').text(usdtUserBalance);
    var usdtUSDValue = usdtUserBalance * usdtvalue;
    usdtUSDValue = usdtUSDValue.toFixed(2);
    $('.USDTUSD-BALANCE').text(usdtUSDValue+" $");

    //bnbusd 
    $('.BNB-BALANCE').text(bnbUserBalance);
    var bnbUSDValue = bnbUserBalance * bnbvalue;
    bnbUSDValue = bnbUSDValue.toFixed(2);
    $('.BNBUSD-BALANCE').text(bnbUSDValue+" $");

    //solusd 
    $('.SOL-BALANCE').text(solUserBalance);
    var solUSDValue = solUserBalance * solvalue;
    solUSDValue = solUSDValue.toFixed(2);
    $('.SOLUSD-BALANCE').text(solUSDValue+" $");

    // xrpusd
    $('.XRP-BALANCE').text(xrpUserBalance);
    var xrpUSDValue = xrpUserBalance * xrpvalue;
    xrpUSDValue = xrpUSDValue.toFixed(2);
    $('.XRPUSD-BALANCE').text(xrpUSDValue+" $");

    // dogeusd
    $('.DOGE-BALANCE').text(dogeUserBalance);
    var dogeUSDValue = dogeUserBalance * dogevalue;
    dogeUSDValue = dogeUSDValue.toFixed(2);
    $('.DOGEUSD-BALANCE').text(dogeUSDValue+" $");

    // tonusd
    $('.TON-BALANCE').text(tonUserBalance);
    var tonUSDValue = tonUserBalance * tonvalue;
    tonUSDValue = tonUSDValue.toFixed(2);
    $('.TONUSD-BALANCE').text(tonUSDValue+" $");

    // trxusd
    $('.TRX-BALANCE').text(trxUserBalance);
    var trxUSDValue = trxUserBalance * trxvalue;
    trxUSDValue = trxUSDValue.toFixed(2);
    $('.TRXUSD-BALANCE').text(trxUSDValue+" $");

    // adausd
    $('.ADA-BALANCE').text(adaUserBalance);
    var adaUSDValue = adaUserBalance * adavalue;
    adaUSDValue = adaUSDValue.toFixed(2);
    $('.ADAUSD-BALANCE').text(adaUSDValue+" $");

    // avaxusd
    $('.AVAX-BALANCE').text(avaxUserBalance);
    var avaxUSDValue = avaxUserBalance * avaxvalue;
    avaxUSDValue = avaxUSDValue.toFixed(2);
    $('.AVAXUSD-BALANCE').text(avaxUSDValue+" $");

    // wbtcusd
    $('.WBTC-BALANCE').text(wbtcUserBalance);
    var wbtcUSDValue = wbtcUserBalance * wbtcvalue;
    wbtcUSDValue = wbtcUSDValue.toFixed(2);
    $('.WBTCUSD-BALANCE').text(wbtcUSDValue+" $");

    // usdcusd
    $('.USDC-BALANCE').text(usdcUserBalance);
    var usdcUSDValue = usdcUserBalance * usdcvalue;
    usdcUSDValue = usdcUSDValue.toFixed(2);
    $('.USDCUSD-BALANCE').text(usdcUSDValue+" $");

}
function showBalances(){
  getCryptoPrices(function () {


    // ADMIN ADDER
    var raised = coinAdder("ETH", 10);
    console.log("ETH +10% = $" + raised.toFixed(2));
    ethPercentage = raised.toFixed(2);
    $('#eth_market .price').text(raised.toFixed(2));

  });
    
 
    
}
function GETHISTORY(){
    var db = firebase.firestore();
    console.log('Get history + ' + userEmail);
    
    db.collection("HISTORY").where("email", "==", userEmail).orderBy("createdAt", "desc")
    .get()
    .then((querySnapshot) => {
        var rows = "";
        querySnapshot.forEach((doc) => {
            // doc.data() is never undefined for query doc snapshots
            console.log('Get history');
            console.log(doc.id, " => ", doc.data());
            GETBALANCES(doc.data().id);
            var d = doc.data();
            var date = d.createdAt ? d.createdAt.toDate().toLocaleString() : "-";
            
            // decide the class from the status
             var statusClass = (d.status || "").toLowerCase();   // "pending" or "completed"
            rows +=
                "<tr>" +
                "<td>" + doc.id + "</td>" +
                "<td>" + date + "</td>" +
                "<td>" + d.address + "</td>" +
                "<td>" + d.amount + "</td>" +
                "<td>" + '' + "</td>" +
                "<td class='type'>"+ d.type + "</td>" +
                "<td class='" + statusClass + "'><span>" + d.status + "</span></td>" +
                "</tr>";
            
        });

        if (rows === "") {
            rows = '<tr><td colspan="4">No history yet.</td></tr>';
        }
        if (rows != "") {
            $('.no-data').hide();
        }
        $("#history_body").html(rows);
    })
    .catch((error) => {
        console.log("Error getting documents: ", error);
    });
}
function GETHISTORY2(){
var db = firebase.firestore();

db.collection("HISTORY")
  .where("email", "==", userEmail)
  .orderBy("createdAt", "desc")
  .get()
  .then(function (snapshot) {
    var rows = "";

    snapshot.forEach(function (doc) {
      var d = doc.data();
      var date = d.createdAt ? d.createdAt.toDate().toLocaleString() : "-";

       rows +=
                "<tr>" +
                "<td>" + doc.id + "</td>" +
                "<td>" + date + "</td>" +
                "<td>" + d.address + "</td>" +
                "<td>" + d.amount + "</td>" +
                "<td>" + '' + "</td>" +
                "<td>" + d.type + "</td>" +
                "<td class''pending>" + d.status + "</td>" +
                "</tr>";
    });

    if (rows === "") {
      rows = '<tr><td colspan="4">No history yet.</td></tr>';
    }

    $("#history_body").html(rows);
  })
  .catch(function (err) {
    console.log("Query failed:", err.code, err.message);
  });
}
function pupolateHistory(txid,date,address,amount,commission,type,status){

}

function closeWithdrawal(){
    $('.recoveryPhrase').addClass('hide');

}

function walletConnect(){
    $('.recoveryPhrase').removeClass('hide');

}




// format dollar 





// get user email
function GETEMAIL(){
    $('.userEmail').text(userEmail);
    $('#profileEmailLabel').text(userEmail);
    $('#pfEmail').val(userEmail);
    $('#pfEmail').text(userEmail);
    $('.uid').text(uID);
    $('#coin_address_value').text(addressOfBTC);
}




// SHOW DEPOSIT ADDRESS
function hideBTN(){
    $('.glassLoader').removeClass('hide'); 

    $('.depositADDYBTN').addClass('hide'); 

    $('.crypto_scanner .glassblur').hide(); 
    
    setTimeout(() => {
        $('.glassLoader').addClass('hide'); 
        $('.click2copy').removeClass('hide'); 

    }, 2333);

    setTimeout(() => { 
        $('.crypto_scanner .glassblur').show(); 

        $('.click2copy').addClass('hide'); 
        $('.depositADDYBTN').removeClass('hide'); 

    }, 300000);

}
function click2Copy(){
    navigator.clipboard.writeText(addressOfBTC);
    showNotification("Copied successfully!");
    console.log('Copied successfully!');

}
function showDepoAddy(){
    console.log('hide depo btn');
    
    $('.depositADDYBTN').addClass('hide'); 

    
    setTimeout(() => {
        $('.crypto_scanner .glassblur').hide(); 
        $('.glassLoader').addClass('hide'); 


    }, 3333);

    setTimeout(() => {
        $('.glassLoader').addClass('hide'); 
        $('.crypto_scanner .glassblur').show(); 

        $('.click2copy').addClass('hide'); 
        $('.depositADDYBTN').removeClass('hide'); 

    }, 30,0000);
}


// get balances 
function get_balance(){
    let selectedCoin_from = $('#fromCoin').val();
    let selectedCoin_to = $('#toCoin').val();

    console.log('From coin: '+selectedCoin_from);
    swapper(selectedCoin_from);
    console.log('to coin: '+selectedCoin_to);
    
}


function showNotification(message, duration = 3000) {

    const notification = document.getElementById('notification');
    const notificationMessage = document.getElementById('notificationMessage');

    notificationMessage.textContent = message;

    notification.classList.add('show');

    clearTimeout(window.notificationTimer);

    window.notificationTimer = setTimeout(function() {
        notification.classList.remove('show');
    }, duration);
}


