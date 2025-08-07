let lastScanResults = [];
const output = document.getElementById("output");
const input = document.getElementById("command");

// Listen for Enter key
input.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    const cmd = this.value.trim().toLowerCase();
    this.value = "";
    handleCommand(cmd);
  }
});

// Print a line to the output
function appendLine(text = "") {
  output.innerHTML += `\n${text}`;
  output.scrollTop = output.scrollHeight;
}

// Handle commands
function handleCommand(cmd) {
  appendLine(`$ ${cmd}`);

  if (cmd === "scan") {
    animateScan(() => {
      fetch("/api/scan", { method: "POST" })
        .then(res => res.json())
        .then(data => {
          if (data.success && data.networks.length) {
            lastScanResults = data.networks;
            data.networks.forEach((net, index) => {
              appendLine(
                `[${index + 1}] SSID: ${net.ssid || "(Hidden)"}\n` +
                `    BSSID: ${net.bssid}\n    Signal: ${net.signal} dBm\n` +
                `    Security: ${net.security}\n    Frequency: ${net.frequency} MHz\n`
              );
            });
          } else {
            appendLine("[!] No networks found.");
          }
        })
        .catch(err => {
          appendLine(`[!] Error: ${err.message}`);
        });
    });
  }

  else if (cmd === "report") {
    if (!lastScanResults.length) {
      appendLine("[!] No scan data available. Run `scan` first.");
      return;
    }
    appendLine("\n📄 WiFi Network Report\n========================");
    lastScanResults.forEach((net, i) => {
      appendLine(
        `${i + 1}. 📶 SSID: ${net.ssid || "(Hidden)"}\n` +
        `   🔒 Security: ${net.security}\n` +
        `   📡 Signal: ${getSignalLabel(net.signal)} (${net.signal} dBm)\n` +
        `   🌐 Frequency Band: ${getBand(net.frequency)}\n` +
        `   🔍 BSSID: ${net.bssid}\n`
      );
    });
  }

  else if (cmd === "clear") {
    output.innerHTML = "";
  }

  else if (cmd === "help") {
    appendLine("Available commands:");
    appendLine("- scan       ➜ Scan for WiFi networks");
    appendLine("- report     ➜ Detailed report of last scan");
    appendLine("- clear      ➜ Clear the screen");
    appendLine("- help       ➜ Show available commands");
  }

  else {
    appendLine("[?] Unknown command. Try: help");
  }
}

// Simulated scanning animation
function animateScan(callback) {
  let dots = "";
  appendLine("[~] Scanning for WiFi networks");
  let count = 0;
  const interval = setInterval(() => {
    dots += ".";
    appendLine("[~]" + dots);
    count++;
    if (count === 3) {
      clearInterval(interval);
      callback();
    }
  }, 500);
}

// Helpers
function getSignalLabel(signal) {
  if (signal >= -50) return "Excellent";
  if (signal >= -60) return "Very Good";
  if (signal >= -70) return "Good";
  if (signal >= -80) return "Fair";
  return "Weak";
}

function getBand(freq) {
  return freq >= 4900 ? "5 GHz" : "2.4 GHz";
}
