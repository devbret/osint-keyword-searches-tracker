import os

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

JSON_FILE_PATH = os.path.join(BASE_DIR, 'search_queries.json')

LOG_FILE_PATH = os.path.join(BASE_DIR, 'activity_log.csv')

FRONTEND_FILES = {
    'index.html',
    'main.css',
    'js/config.js',
    'js/api.js',
    'js/dom.js',
    'js/keywords.js',
    'js/popups.js',
    'js/stats.js',
    'js/charts.js',
    'js/main.js',
}
