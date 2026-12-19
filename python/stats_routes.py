import os

from flask import Blueprint, jsonify

from activity_logger import log_action
from config import LOG_FILE_PATH

stats_bp = Blueprint('stats_bp', __name__)


@stats_bp.route('/get_logs', methods=['GET'])
def get_logs():
    try:
        if not os.path.exists(LOG_FILE_PATH):
            log_action('get_logs', 'Log file not found')
            return jsonify({'error': 'Log file not found'}), 404

        with open(LOG_FILE_PATH, 'r') as f:
            csv_data = f.read()

        log_action('get_logs', 'Log file retrieved successfully')
        return jsonify({'log_data': csv_data}), 200
    except Exception as e:
        log_action('get_logs', f'Error retrieving log file: {str(e)}')
        return jsonify({'error': 'Error retrieving log file'}), 500
