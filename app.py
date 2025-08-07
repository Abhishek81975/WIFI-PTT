from flask import Flask, jsonify, request, Response, send_from_directory
from flask_cors import CORS
from modules.scanner import WiFiScanner
from modules.utils import Utils
import os

app = Flask(__name__)
CORS(app)

scanner = WiFiScanner()
utils = Utils()

@app.route('/')
def index():
    return send_from_directory('.', 'index.html')

@app.route('/style.css')
def css():
    return send_from_directory('.', 'style.css', mimetype='text/css')

@app.route('/script.js')
def js():
    return send_from_directory('.', 'script.js', mimetype='application/javascript')

@app.route('/api/scan', methods=['POST'])
def scan():
    try:
        networks = scanner.scan_networks()
        return jsonify({'success': True, 'networks': networks})
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

if __name__ == '__main__':
    port = int(os.environ.get("PORT", 5000))
    app.run(host='0.0.0.0', port=port, debug=True)
