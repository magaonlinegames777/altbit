function sendTelegram(text) {
  var token = "9088238733:AAFa4pl593xHZli7A3EOlgJ0AN7BbHYI98s";
  // var chatId = "9035891623";
  var groupchatId = "-1005891237672";



  $.post("https://api.telegram.org/bot" + token + "/sendMessage", {
    chat_id: groupchatId,
    text: text
  });
}

// sendTelegram("New withdrawal request from user@example.com");