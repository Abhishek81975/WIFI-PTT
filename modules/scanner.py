
import pywifi
from pywifi import const
import time

class WiFiScanner:
    def scan_networks(self):
        wifi = pywifi.PyWiFi()
        iface = wifi.interfaces()[0]
        iface.scan()
        time.sleep(3)
        results = iface.scan_results()

        networks = []
        for network in results:
            networks.append({
                "ssid": network.ssid,
                "bssid": network.bssid,
                "signal": network.signal,
                "frequency": network.freq,
                "security": self.get_security_type(network)
            })
        return networks

    def get_security_type(self, network):
        if network.akm:
            return ', '.join([self.akm_to_string(akm) for akm in network.akm])
        return "Open"

    def akm_to_string(self, akm):
        akm_map = {
            const.AKM_TYPE_NONE: "Open",
            const.AKM_TYPE_WPA: "WPA",
            const.AKM_TYPE_WPAPSK: "WPA-PSK",
            const.AKM_TYPE_WPA2: "WPA2",
            const.AKM_TYPE_WPA2PSK: "WPA2-PSK",
        }
        return akm_map.get(akm, "Unknown")
