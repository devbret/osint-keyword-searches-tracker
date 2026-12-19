import csv
import json
import os

from config import JSON_FILE_PATH, LOG_FILE_PATH


def ensure_queries_file():
    if not os.path.exists(JSON_FILE_PATH):
        with open(JSON_FILE_PATH, 'w') as f:
            json.dump([], f)
    else:
        with open(JSON_FILE_PATH, 'r') as f:
            queries = json.load(f)
        if isinstance(queries, list) and all(isinstance(item, str) for item in queries):
            queries = [[query, 0] for query in queries]
            with open(JSON_FILE_PATH, 'w') as f:
                json.dump(queries, f)


def ensure_log_file():
    if not os.path.exists(LOG_FILE_PATH):
        with open(LOG_FILE_PATH, 'w', newline='') as f:
            writer = csv.writer(f)
            writer.writerow(['date and time', 'type of action', 'specific action taken'])


def load_queries():
    with open(JSON_FILE_PATH, 'r') as f:
        return json.load(f)


def save_queries(queries):
    with open(JSON_FILE_PATH, 'w') as f:
        json.dump(queries, f)
