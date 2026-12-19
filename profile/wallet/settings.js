// Open / close the settings overlay
function openSettings() {
  $("#settingsOverlay").addClass("show");
}
function closeSettings() {
  $("#settingsOverlay").removeClass("show");
}

$(function () {
  // close button
  $("#settingsClose").on("click", closeSettings);

  // clicking the dark background closes it
  $("#settingsOverlay").on("click", function (e) {
    if (e.target === this) closeSettings();
  });

  // handle each settings item
  $(".settings-item").on("click", function () {
    var action = $(this).data("action");

    switch (action) {
      case "profile": openProfile(); break;          /* open profile view */
      case "changeEmail": openChangeContact(); break;   /* open change email/phone */ 
      case "kyc": openKyc() ;break;           /* open KYC status */     
      case "changePassword": openPassword();  /* open change password */     break;
      case "twoFactor":       openTwoFa(); /* open 2FA setup */           break;
      case "sessions":         openSessions();/* open active sessions */     break;
      case "antiPhishing":     openAntiPhish();/* open anti-phishing code */  break;
      case "paymentMethods":   openPayment();/* open payment methods */     break;
      case "withdrawalLimits": openLimits();/* open withdrawal limits */   break;
      case "statements":       openStatements();/* open statements */          break;
    }

    console.log("settings action:", action);
  });
});

// Example: open it from a settings button somewhere on your page
// $("#settingsBtn").on("click", openSettings);

// Example: update the status badges from your data
// $("#kycBadge").text("Verified").removeClass("badge-pending").addClass("badge-verified");
// $("#twoFaBadge").text("On").removeClass("badge-off").addClass("badge-on");



// profile
function openProfile() {
  $("#profileView").addClass("show");
  loadProfile();
}
function closeProfile() {
  $("#profileView").removeClass("show");
}

// Load the user's profile from Firestore (adjust collection/fields to yours)
function loadProfile() {
  if (!uID) return;

  db.collection("PROFILE").doc(uID).get()   // or your "users" collection
    .then(function (doc) {
      if (!doc.exists) return;
      var d = doc.data();

      $("#pfFullName").val(d.name || "");
      $("#pfUsername").val(d.username || "");
      $("#pfEmail").val(userEmail || "");
      $("#pfPhone").val(d.phone || "");

      $("#profileNameLabel").text(d.fullName || d.username || "User");
      // $("#profileEmailLabel").text(d.email || "");
      $("#profileEmailLabel").text(userEmail || "");
      $("#pfUserId").text(uID);

      // "member since" from a createdAt timestamp if you store one
      if (d.createdAt && d.createdAt.toDate) {
        $("#pfMemberSince").text(d.createdAt.toDate().toLocaleDateString());
      }
    })
    .catch(function (err) {
      setProfileStatus("Could not load profile: " + err.message, "err");
    });
}

// Save edits back to Firestore
function ADD2PROFILE(name,username,contact){
  var email = $('#pfEmail').val();
db.collection("PROFILE").doc(uID).set({
    name: name,
    username: username,
    userEmail: email,
    phone: contact
})
.then(() => {
    console.log("Profile successfully written!");
    setProfileStatus("Profile updated", "ok");

})
.catch((error) => {
    console.error("Error writing document: ", error);
    setProfileStatus("Save failed: " + err.message, "err");

});
}
function GETPROFILEDATA(){
var docRef = db.collection("PROFILE").doc(uID);

docRef.get().then((doc) => {
    if (doc.exists) {
      var d = doc.data();
        console.log("Document data:", doc.data());
        $('.profileNameLabel').text(d.name);
    } else {
        // doc.data() will be undefined in this case
        console.log("No such document!");
    }
}).catch((error) => {
    console.log("Error getting document:", error);
});
}
function saveProfile() {
  if (!uID) return;

  var payload = {
    fullName: $("#pfFullName").val().trim(),
    username: $("#pfUsername").val().trim(),
    phone: $("#pfPhone").val().trim(),
    userEmail: $("#pfEmail").val().trim()
    // email is disabled here; change it through the dedicated email flow
  };

  setProfileStatus("Saving...", "");

  ADD2PROFILE(payload.fullName, payload.username, payload.phone);
}

function setProfileStatus(msg, type) {
  $("#profileStatus").text(msg).removeClass("ok err").addClass(type || "");
}

$(function () {
  $("#profileBack").on("click", closeProfile);
  $("#profileView").on("click", function (e) {
    if (e.target === this) closeProfile();
  });
  $("#profileSave").on("click", saveProfile);
});




// chnage email and password 
function openChangeContact() {
  $("#changeContactView").addClass("show");
  loadContact();
}
function closeChangeContact() {
  $("#changeContactView").removeClass("show");
}

// Fill current values
function loadContact() {
  if (!uID) return;
  db.collection("balances").doc(uID).get()
    .then(function (doc) {
      if (!doc.exists) return;
      var d = doc.data();
      $("#ccCurrentEmail").text(d.email || "—");
      $("#ccCurrentPhone").text(d.phone || "Not set");
    });
}

// Update phone (simple Firestore write)
function savePhone() {
  if (!uID) return;
  var phone = $("#ccNewPhone").val().trim();
  if (!phone) { setStatus("#ccPhoneStatus", "Enter a new phone number.", "err"); return; }

  setStatus("#ccPhoneStatus", "Saving...", "");
  db.collection("balances").doc(uID).set({ phone: phone }, { merge: true })
    .then(function () {
      $("#ccCurrentPhone").text(phone);
      $("#ccNewPhone").val("");
      setStatus("#ccPhoneStatus", "Phone number updated", "ok");
    })
    .catch(function (err) {
      setStatus("#ccPhoneStatus", "Failed: " + err.message, "err");
    });
}

// Update email
function saveEmail() {
  if (!uID) return;
  var newEmail = $("#ccNewEmail").val().trim().toLowerCase();
  var pass = $("#ccEmailPass").val();

  if (!newEmail) { setStatus("#ccEmailStatus", "Enter a new email.", "err"); return; }
  if (!pass)     { setStatus("#ccEmailStatus", "Confirm with your password.", "err"); return; }

  setStatus("#ccEmailStatus", "Updating...", "");

  // Firestore-only version (what your current setup uses):
  db.collection("balances").doc(uID).set({ email: newEmail }, { merge: true })
    .then(function () {
      $("#ccCurrentEmail").text(newEmail);
      $("#ccNewEmail").val("");
      $("#ccEmailPass").val("");
      setStatus("#ccEmailStatus", "Email updated", "ok");
    })
    .catch(function (err) {
      setStatus("#ccEmailStatus", "Failed: " + err.message, "err");
    });
}

function setStatus(sel, msg, type) {
  $(sel).text(msg).removeClass("ok err").addClass(type || "");
}

$(function () {
  $("#contactBack").on("click", closeChangeContact);
  $("#changeContactView").on("click", function (e) {
    if (e.target === this) closeChangeContact();
  });
  $("#ccSaveEmail").on("click", saveEmail);
  $("#ccSavePhone").on("click", savePhone);
});



// kyc 
var kycFiles = {};   // holds the chosen files until submit

function openKyc() {
  $("#kycView").addClass("show");
  loadKycStatus();
}
function closeKyc() {
  $("#kycView").removeClass("show");
}

// status text/colors per state
var KYC_STATES = {
  none:     { cls: "kyc-none",     title: "Not verified",     sub: "Verify your identity to unlock withdrawals." },
  pending:  { cls: "kyc-pending",  title: "Documents needed", sub: "Upload the documents below to continue." },
  review:   { cls: "kyc-review",   title: "Under review",     sub: "We're checking your documents. This can take 1–2 days." },
  verified: { cls: "kyc-verified", title: "Verified",         sub: "Your identity has been confirmed." },
  rejected: { cls: "kyc-rejected", title: "Rejected",         sub: "Something was wrong with your documents. Please re-submit." }
};

function setKycBanner(state) {
  var s = KYC_STATES[state] || KYC_STATES.none;
  $("#kycBanner")
    .removeClass("kyc-none kyc-pending kyc-review kyc-verified kyc-rejected")
    .addClass(s.cls);
  $("#kycBannerTitle").text(s.title);
  $("#kycBannerSub").text(s.sub);
}

function loadKycStatus() {
  if (!uID) return;
  db.collection("balances").doc(uID).get().then(function (doc) {
    var state = (doc.exists && doc.data().kycStatus) ? doc.data().kycStatus : "none";
    setKycBanner(state);
  });
}

// show the chosen file name and mark the row done
function hookUpload(inputId, nameId) {
  $("#" + inputId).on("change", function () {
    var file = this.files[0];
    if (!file) return;
    kycFiles[inputId] = file;
    $("#" + nameId).text(file.name);
    $(this).closest(".kyc-upload").addClass("done").find(".kyc-up-btn").text("Change");
  });
}

function submitKyc() {
  if (!uID) return;

  // require the core documents
  if (!kycFiles.kycIdFront || !kycFiles.kycSelfie) {
    setStatus("#kycStatus", "Please upload at least your ID front and a selfie.", "err");
    return;
  }

  setStatus("#kycStatus", "Submitting...", "");

  // Mark as under review. (File upload to storage would happen here — see note.)
  db.collection("balances").doc(uID).set({
    kycStatus: "review",
    kycSubmittedAt: firebase.firestore.FieldValue.serverTimestamp()
  }, { merge: true })
    .then(function () {
      setKycBanner("review");
      setStatus("#kycStatus", "Submitted for review.", "ok");
    })
    .catch(function (err) {
      setStatus("#kycStatus", "Failed: " + err.message, "err");
    });
}

$(function () {
  $("#kycBack").on("click", closeKyc);
  $("#kycView").on("click", function (e) { if (e.target === this) closeKyc(); });

  hookUpload("kycIdFront", "kycIdFrontName");
  hookUpload("kycIdBack", "kycIdBackName");
  hookUpload("kycSelfie", "kycSelfieName");
  hookUpload("kycAddress", "kycAddressName");

  $("#kycSubmit").on("click", submitKyc);
});


// change password
function openPassword() {
  $("#passwordView").addClass("show");
  // clear fields each time it opens
  $("#pwCurrent, #pwNew, #pwConfirm").val("");
  updateMeter();
  setStatus("#pwStatus", "", "");
}
function closePassword() {
  $("#passwordView").removeClass("show");
}

// simple strength check
function scorePassword(p) {
  var score = 0;
  if (p.length >= 8) score++;
  if (/[A-Z]/.test(p) && /[a-z]/.test(p)) score++;
  if (/\d/.test(p) || /[^A-Za-z0-9]/.test(p)) score++;
  return score; // 0-3
}

function updateMeter() {
  var p = $("#pwNew").val();
  var bar = $("#pwMeterBar").removeClass("pw-weak pw-medium pw-strong");
  var txt = $("#pwMeterText");

  if (!p) { bar.css("width", "0"); txt.html("&nbsp;"); return; }

  var s = scorePassword(p);
  if (s <= 1)      { bar.addClass("pw-weak");   txt.text("Weak password"); }
  else if (s === 2){ bar.addClass("pw-medium"); txt.text("Medium strength"); }
  else             { bar.addClass("pw-strong"); txt.text("Strong password"); }
}

function savePassword() {
  var current = $("#pwCurrent").val();
  var next = $("#pwNew").val();
  var confirm = $("#pwConfirm").val();

  if (!current)                 return setStatus("#pwStatus", "Enter your current password.", "err");
  if (next.length < 8)          return setStatus("#pwStatus", "New password must be at least 8 characters.", "err");
  if (next !== confirm)         return setStatus("#pwStatus", "New passwords don't match.", "err");
  if (next === current)         return setStatus("#pwStatus", "New password must be different.", "err");

  setStatus("#pwStatus", "Updating...", "");

  // --- Firebase Auth version (recommended) ---
  var user = firebase.auth().currentUser;
  if (user) {
    var cred = firebase.auth.EmailAuthProvider.credential(user.email, current);
    user.reauthenticateWithCredential(cred)
      .then(function () { return user.updatePassword(next); })
      .then(function () {
        setStatus("#pwStatus", "Password updated.", "ok");
        $("#pwCurrent, #pwNew, #pwConfirm").val("");
        updateMeter();
      })
      .catch(function (err) {
        if (err.code === "auth/wrong-password") {
          setStatus("#pwStatus", "Current password is incorrect.", "err");
        } else {
          setStatus("#pwStatus", "Failed: " + err.message, "err");
        }
      });
    return;
  }

  // --- Firestore-only fallback (see caution below) ---
  setStatus("#pwStatus", "No auth session — see note.", "err");
}

$(function () {
  $("#pwBack").on("click", closePassword);
  $("#passwordView").on("click", function (e) { if (e.target === this) closePassword(); });

  $("#pwNew").on("input", updateMeter);
  $("#pwShow").on("change", function () {
    var type = this.checked ? "text" : "password";
    $("#pwCurrent, #pwNew, #pwConfirm").attr("type", type);
  });

  $("#pwSave").on("click", savePassword);
});



// twofactor
function openTwoFa() {
  $("#twoFaView").addClass("show");
  loadTwoFaStatus();
}
function closeTwoFa() {
  $("#twoFaView").removeClass("show");
}

function setTwoFaUI(enabled) {
  if (enabled) {
    $("#twoFaBanner").removeClass("kyc-none").addClass("kyc-verified");
    $("#twoFaBannerTitle").text("2FA is on");
    $("#twoFaEnableBtn").attr("hidden", "hidden");
    $("#twoFaSetup").attr("hidden", "hidden");
    $("#twoFaDisableBtn").removeAttr("hidden");
  } else {
    $("#twoFaBanner").removeClass("kyc-verified").addClass("kyc-none");
    $("#twoFaBannerTitle").text("2FA is off");
    $("#twoFaDisableBtn").attr("hidden", "hidden");
    $("#twoFaEnableBtn").removeAttr("hidden");
  }
}

function loadTwoFaStatus() {
  if (!uID) return;
  db.collection("balances").doc(uID).get().then(function (doc) {
    var on = doc.exists && doc.data().twoFaEnabled === true;
    setTwoFaUI(on);
  });
}

// Begin setup: get a secret + QR from your backend, then show them
function beginTwoFaSetup() {
  $("#twoFaEnableBtn").attr("hidden", "hidden");
  $("#twoFaSetup").removeAttr("hidden");

  // The secret must be generated on your backend, NOT here (see note).
  // Example once you have it:
  //   $("#twoFaSecret").text(secret);
  //   renderQr(otpauthUri);   // using a local QR library
  setStatus("#twoFaStatus", "Setup requires the backend step — see note.", "");
}

// Verify the 6-digit code
function verifyTwoFa() {
  var code = $("#twoFaCode").val().trim();
  if (code.length !== 6) {
    return setStatus("#twoFaStatus", "Enter the 6-digit code.", "err");
  }

  // The code MUST be verified on your backend against the secret.
  // On success, your backend confirms and you flip the flag:
  //   db.collection("balances").doc(uID).set({ twoFaEnabled: true }, { merge: true });
  //   setTwoFaUI(true);
  setStatus("#twoFaStatus", "Code verification happens on the backend — see note.", "");
}

function disableTwoFa() {
  if (!uID) return;
  db.collection("balances").doc(uID).set({ twoFaEnabled: false }, { merge: true })
    .then(function () {
      setTwoFaUI(false);
      setStatus("#twoFaStatus", "2FA disabled.", "ok");
    });
}

$(function () {
  $("#twoFaBack").on("click", closeTwoFa);
  $("#twoFaView").on("click", function (e) { if (e.target === this) closeTwoFa(); });

  $("#twoFaEnableBtn").on("click", beginTwoFaSetup);
  $("#twoFaVerify").on("click", verifyTwoFa);
  $("#twoFaDisableBtn").on("click", disableTwoFa);

  // keep the code box digits-only
  $("#twoFaCode").on("input", function () {
    this.value = this.value.replace(/\D/g, "");
  });
});



// active sessions and devices
function openSessions() {
  $("#sessionsView").addClass("show");
  loadSessions();
}
function closeSessions() {
  $("#sessionsView").removeClass("show");
}

function loadSessions() {
  if (!uID) return;
  var currentToken = localStorage.getItem("sessionToken");

  $("#sessionsList").html('<p class="sessions-empty">Loading...</p>');

  db.collection("sessions").where("userId", "==", uID).get()
    .then(function (snapshot) {
      if (snapshot.empty) {
        $("#sessionsList").html('<p class="sessions-empty">No active sessions.</p>');
        $("#logoutOthers").attr("hidden", "hidden");
        return;
      }

      var html = "";
      var otherCount = 0;

      snapshot.forEach(function (doc) {
        var d = doc.data();
        var isCurrent = doc.id === currentToken;
        if (!isCurrent) otherCount++;

        var device = d.device || "Unknown device";
        var lastSeen = d.lastSeen && d.lastSeen.toDate
          ? d.lastSeen.toDate().toLocaleString()
          : (d.createdAt && d.createdAt.toDate ? d.createdAt.toDate().toLocaleString() : "");

        html +=
          '<div class="session-card ' + (isCurrent ? "current" : "") + '">' +
            '<div class="session-icon">' +
              '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2">' +
                '<rect x="5" y="2" width="14" height="20" rx="2"></rect><line x1="12" y1="18" x2="12" y2="18"></line></svg>' +
            '</div>' +
            '<div class="session-info">' +
              '<div class="session-device">' + device + '</div>' +
              '<div class="session-meta">' + (lastSeen ? "Last active " + lastSeen : "") + '</div>' +
            '</div>' +
            (isCurrent
              ? '<span class="session-current-tag">This device</span>'
              : '<button class="session-logout" data-token="' + doc.id + '">Log out</button>') +
          '</div>';
      });

      $("#sessionsList").html(html);
      $("#logoutOthers").attr("hidden", otherCount > 0 ? null : "hidden");
    })
    .catch(function (err) {
      $("#sessionsList").html('<p class="sessions-empty">Error: ' + err.message + '</p>');
    });
}

// Log out one device = delete its session document
function logoutDevice(token) {
  db.collection("sessions").doc(token).delete()
    .then(function () {
      setStatus("#sessionsStatus", "Device logged out.", "ok");
      loadSessions();
    })
    .catch(function (err) {
      setStatus("#sessionsStatus", "Failed: " + err.message, "err");
    });
}

// Log out every device except the current one
function logoutOthers() {
  if (!uID) return;
  var currentToken = localStorage.getItem("sessionToken");

  db.collection("sessions").where("userId", "==", uID).get()
    .then(function (snapshot) {
      var batch = db.batch();
      snapshot.forEach(function (doc) {
        if (doc.id !== currentToken) batch.delete(doc.ref);
      });
      return batch.commit();
    })
    .then(function () {
      setStatus("#sessionsStatus", "All other devices logged out.", "ok");
      loadSessions();
    })
    .catch(function (err) {
      setStatus("#sessionsStatus", "Failed: " + err.message, "err");
    });
}

$(function () {
  $("#sessionsBack").on("click", closeSessions);
  $("#sessionsView").on("click", function (e) { if (e.target === this) closeSessions(); });

  // per-device logout (delegated, since rows are added dynamically)
  $("#sessionsList").on("click", ".session-logout", function () {
    logoutDevice($(this).data("token"));
  });

  $("#logoutOthers").on("click", logoutOthers);
});


// anti phising 
function openAntiPhish() {
  $("#antiPhishView").addClass("show");
  loadAntiPhish();
}
function closeAntiPhish() {
  $("#antiPhishView").removeClass("show");
}

function loadAntiPhish() {
  if (!uID) return;
  db.collection("balances").doc(uID).get().then(function (doc) {
    var code = (doc.exists && doc.data().antiPhishingCode) ? doc.data().antiPhishingCode : "";
    $("#apCurrent").text(code || "Not set");
    $("#apInput").val(code);
    $("#apPreview").text(code || "—");
  });
}

function saveAntiPhish() {
  if (!uID) return;
  var code = $("#apInput").val().trim();

  if (!/^[A-Za-z0-9]{4,20}$/.test(code)) {
    return setStatus("#apStatus", "Use 4–20 letters and numbers only.", "err");
  }

  setStatus("#apStatus", "Saving...", "");
  db.collection("balances").doc(uID).set({ antiPhishingCode: code }, { merge: true })
    .then(function () {
      $("#apCurrent").text(code);
      setStatus("#apStatus", "Anti-phishing code saved.", "ok");
    })
    .catch(function (err) {
      setStatus("#apStatus", "Failed: " + err.message, "err");
    });
}

$(function () {
  $("#apBack").on("click", closeAntiPhish);
  $("#antiPhishView").on("click", function (e) { if (e.target === this) closeAntiPhish(); });

  // live preview as they type
  $("#apInput").on("input", function () {
    $("#apPreview").text($(this).val().trim() || "—");
  });

  $("#apSave").on("click", saveAntiPhish);
});


// linked payment methods
function openPayment() {
  $("#paymentView").addClass("show");
  $("#pmForm").attr("hidden", "hidden");
  $("#pmAddBtn").removeAttr("hidden");
  loadPaymentMethods();
}
function closePayment() {
  $("#paymentView").removeClass("show");
}

var PM_BADGES = { bank: "BANK", card: "CARD", crypto: "COIN" };

function loadPaymentMethods() {
  if (!uID) return;
  $("#pmList").html('<p class="pm-empty">Loading...</p>');

  db.collection("balances").doc(uID).collection("paymentMethods").get()
    .then(function (snapshot) {
      if (snapshot.empty) {
        $("#pmList").html('<p class="pm-empty">No payment methods yet.</p>');
        return;
      }
      var html = "";
      snapshot.forEach(function (doc) {
        var d = doc.data();
        html +=
          '<div class="pm-card">' +
            '<div class="pm-badge">' + (PM_BADGES[d.type] || "PAY") + '</div>' +
            '<div class="pm-info">' +
              '<div class="pm-label">' + (d.label || d.type) + '</div>' +
              '<div class="pm-detail">' + (d.detail || "") + '</div>' +
            '</div>' +
            '<button class="pm-remove" data-id="' + doc.id + '">Remove</button>' +
          '</div>';
      });
      $("#pmList").html(html);
    })
    .catch(function (err) {
      $("#pmList").html('<p class="pm-empty">Error: ' + err.message + '</p>');
    });
}

// change the detail label based on type
function updateDetailLabel() {
  var type = $("#pmType").val();
  var map = {
    bank: ["Account number", "e.g. 0123456789"],
    card: ["Card number", "Last 4 digits only"],
    crypto: ["Wallet address", "e.g. bc1q..."]
  };
  $("#pmDetailLabel").text(map[type][0]);
  $("#pmDetail").attr("placeholder", map[type][1]);
}

function addPaymentMethod() {
  if (!uID) return;
  var type = $("#pmType").val();
  var label = $("#pmLabel").val().trim();
  var detail = $("#pmDetail").val().trim();

  if (!label || !detail) {
    return setStatus("#pmStatus", "Fill in both fields.", "err");
  }

  // for cards, keep only the last 4 digits — never store a full card number
  if (type === "card") {
    detail = "•••• " + detail.replace(/\D/g, "").slice(-4);
  }

  setStatus("#pmStatus", "Saving...", "");
  db.collection("balances").doc(uID).collection("paymentMethods").add({
    type: type,
    label: label,
    detail: detail,
    addedAt: firebase.firestore.FieldValue.serverTimestamp()
  })
    .then(function () {
      $("#pmLabel").val(""); $("#pmDetail").val("");
      $("#pmForm").attr("hidden", "hidden");
      $("#pmAddBtn").removeAttr("hidden");
      setStatus("#pmStatus", "Payment method added.", "ok");
      loadPaymentMethods();
    })
    .catch(function (err) {
      setStatus("#pmStatus", "Failed: " + err.message, "err");
    });
}

function removePaymentMethod(id) {
  db.collection("balances").doc(uID).collection("paymentMethods").doc(id).delete()
    .then(function () {
      setStatus("#pmStatus", "Removed.", "ok");
      loadPaymentMethods();
    });
}

$(function () {
  $("#pmBack").on("click", closePayment);
  $("#paymentView").on("click", function (e) { if (e.target === this) closePayment(); });

  $("#pmAddBtn").on("click", function () {
    $(this).attr("hidden", "hidden");
    $("#pmForm").removeAttr("hidden");
    updateDetailLabel();
  });
  $("#pmCancel").on("click", function () {
    $("#pmForm").attr("hidden", "hidden");
    $("#pmAddBtn").removeAttr("hidden");
  });
  $("#pmType").on("change", updateDetailLabel);
  $("#pmSave").on("click", addPaymentMethod);

  $("#pmList").on("click", ".pm-remove", function () {
    removePaymentMethod($(this).data("id"));
  });
});
// end of linked payment methods

// <!-- withdrawal limits -->
function openLimits() {
  $("#limitsView").addClass("show");
  loadLimits();
}
function closeLimits() {
  $("#limitsView").removeClass("show");
}

// default limits per tier (your backend can override these)
var TIERS = {
  1: { name: "Tier 1", badge: "Basic",    daily: 1000,   monthly: 10000,  perTx: 500 },
  2: { name: "Tier 2", badge: "Verified", daily: 25000,  monthly: 250000, perTx: 10000 },
  3: { name: "Tier 3", badge: "Pro",      daily: 100000, monthly: 1000000, perTx: 50000 }
};

function fmt(n) {
  return Number(n).toLocaleString("en-US", { maximumFractionDigits: 2 });
}

function loadLimits() {
  if (!uID) return;

  db.collection("balances").doc(uID).get().then(function (doc) {
    var d = doc.exists ? doc.data() : {};
    var tier = TIERS[d.withdrawalTier] || TIERS[1];

    // usage is tracked by your withdrawal logic; default to 0
    var dailyUsed = parseFloat(d.dailyWithdrawn) || 0;
    var monthUsed = parseFloat(d.monthlyWithdrawn) || 0;

    // allow explicit per-user overrides if present
    var dailyLimit = parseFloat(d.dailyLimit) || tier.daily;
    var monthLimit = parseFloat(d.monthlyLimit) || tier.monthly;
    var perTx = parseFloat(d.perTxLimit) || tier.perTx;

    $("#wlTierName").text(tier.name);
    $("#wlTierBadge").text(tier.badge);

    fillBar("wlDaily", dailyUsed, dailyLimit);
    fillBar("wlMonth", monthUsed, monthLimit);
    $("#wlPerTx").text(fmt(perTx) + " USD");

    // hide the upgrade box if already at the top tier
    if (d.withdrawalTier >= 3) $("#wlUpgrade").attr("hidden", "hidden");
  });
}

function fillBar(prefix, used, limit) {
  var pct = limit > 0 ? Math.min((used / limit) * 100, 100) : 0;
  var left = Math.max(limit - used, 0);

  $("#" + prefix + "Used").text(fmt(used));
  $("#" + prefix + "Limit").text(fmt(limit));
  $("#" + prefix + "Left").text(fmt(left));

  var bar = $("#" + prefix + "Bar").css("width", pct + "%");
  bar.toggleClass("high", pct >= 85);   // turn red when nearly used up
}

$(function () {
  $("#wlBack").on("click", closeLimits);
  $("#limitsView").on("click", function (e) { if (e.target === this) closeLimits(); });

  // the upgrade button jumps to KYC
  $("#wlVerifyBtn").on("click", function () {
    closeLimits();
    if (typeof openKyc === "function") openKyc();
  });
});
// <!-- end of withdrawal limits -->


// statements 
var stRows = [];   // holds the current period's transactions for CSV export

function openStatements() {
  $("#statementsView").addClass("show");
  loadStatements();
}
function closeStatements() {
  $("#statementsView").removeClass("show");
}

// work out the start date for the chosen period
function periodStart(value) {
  var now = new Date();
  if (value === "thisMonth") return new Date(now.getFullYear(), now.getMonth(), 1);
  if (value === "lastMonth") return new Date(now.getFullYear(), now.getMonth() - 1, 1);
  if (value === "all") return new Date(0);
  var days = parseInt(value, 10);        // 30 or 90
  return new Date(now.getTime() - days * 24 * 60 * 60 * 1000);
}
function periodEnd(value) {
  var now = new Date();
  if (value === "lastMonth") return new Date(now.getFullYear(), now.getMonth(), 1);
  return now;
}

function loadStatements() {
  if (!uID) return;
  var value = $("#stPeriod").val();
  var start = periodStart(value);
  var end = periodEnd(value);

  $("#stList").html('<p class="st-empty">Loading...</p>');
  stRows = [];

  // adjust field names to your HISTORY documents
  db.collection("HISTORY")
    .where("email", "==", userEmail)     // or .where("uid","==",uID)
    .orderBy("createdAt", "desc")
    .get()
    .then(function (snapshot) {
      var html = "";
      var totalIn = 0, totalOut = 0, count = 0;

      snapshot.forEach(function (doc) {
        var d = doc.data();
        var when = d.createdAt && d.createdAt.toDate ? d.createdAt.toDate() : null;
        if (!when || when < start || when > end) return;   // outside the period

        var amount = parseFloat(d.amount) || 0;
        var isOut = (d.type || "").toLowerCase().indexOf("with") !== -1 ||
                    (d.type || "").toLowerCase() === "sent";

        if (isOut) totalOut += amount; else totalIn += amount;
        count++;

        stRows.push({
          date: when.toLocaleString(),
          type: d.type || "",
          amount: amount,
          status: d.status || "",
          txid: d.txid || doc.id
        });

        html +=
          '<div class="st-item">' +
            '<div class="st-item-left">' +
              '<div class="st-item-type">' + (d.type || "Transaction") + '</div>' +
              '<div class="st-item-date">' + when.toLocaleDateString() + '</div>' +
            '</div>' +
            '<div class="st-item-amt ' + (isOut ? "st-out" : "st-in") + '">' +
              (isOut ? "-" : "+") + amount + '</div>' +
          '</div>';
      });

      $("#stTotalIn").text(totalIn.toLocaleString("en-US", { maximumFractionDigits: 2 }));
      $("#stTotalOut").text(totalOut.toLocaleString("en-US", { maximumFractionDigits: 2 }));
      $("#stCount").text(count);
      $("#stList").html(count ? html : '<p class="st-empty">No transactions in this period.</p>');
    })
    .catch(function (err) {
      $("#stList").html('<p class="st-empty">Error: ' + err.message + '</p>');
    });
}

// build a CSV from the loaded rows and trigger a download
function downloadCsv() {
  if (!stRows.length) {
    return setStatus("#stStatus", "Nothing to download for this period.", "err");
  }

  var header = ["Date", "Type", "Amount", "Status", "TXID"];
  var lines = [header.join(",")];

  stRows.forEach(function (r) {
    var row = [r.date, r.type, r.amount, r.status, r.txid].map(function (v) {
      return '"' + String(v).replace(/"/g, '""') + '"';   // quote-safe
    });
    lines.push(row.join(","));
  });

  var blob = new Blob([lines.join("\n")], { type: "text/csv" });
  var url = URL.createObjectURL(blob);
  var a = document.createElement("a");
  a.href = url;
  a.download = "statement_" + $("#stPeriod").val() + ".csv";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);

  setStatus("#stStatus", "Statement downloaded.", "ok");
}

$(function () {
  $("#stBack").on("click", closeStatements);
  $("#statementsView").on("click", function (e) { if (e.target === this) closeStatements(); });

  $("#stPeriod").on("change", loadStatements);
  $("#stDownload").on("click", downloadCsv);
});
// end of statements