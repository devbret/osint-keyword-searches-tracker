import json

from flask import Blueprint, jsonify, request

from activity_logger import log_action
from data_store import load_queries, save_queries

query_bp = Blueprint('query_bp', __name__)


@query_bp.route('/get_queries', methods=['GET'])
def get_queries():
    queries = load_queries()
    log_action('get_queries', 'Retrieved queries')
    return jsonify(queries)


@query_bp.route('/update_queries', methods=['POST'])
def update_queries():
    new_queries = request.json.get('query')
    if not new_queries:
        log_action('update_queries', 'No query provided')
        return jsonify({'error': 'No query provided'}), 400

    queries = load_queries()

    flat_queries = [item for sublist in new_queries for item in (sublist if isinstance(sublist, list) else [sublist])]
    unique_queries = list(set(flat_queries))

    added_queries = []
    for uq in unique_queries:
        if not any(uq == q[0] for q in queries):
            queries.append([uq, 0])
            added_queries.append(uq)

    save_queries(queries)

    log_action('update_queries', f'"{added_queries}"')
    return jsonify({'message': 'Queries added successfully'}), 200


@query_bp.route('/delete_query', methods=['DELETE'])
def delete_query():
    keyword_to_delete = request.json.get('query')
    if not keyword_to_delete:
        log_action('delete_query', 'No query provided')
        return jsonify({'error': 'No query provided'}), 400

    try:
        queries = load_queries()

        queries = [q for q in queries if q[0] != keyword_to_delete]

        save_queries(queries)

        log_action('delete_query', f'Deleted query: {keyword_to_delete}')
        return jsonify({'message': f'Query "{keyword_to_delete}" deleted successfully'}), 200

    except FileNotFoundError:
        log_action('delete_query', 'JSON file not found')
        return jsonify({'error': 'JSON file not found'}), 500
    except json.JSONDecodeError:
        log_action('delete_query', 'Error decoding JSON file')
        return jsonify({'error': 'Error decoding JSON file'}), 500


@query_bp.route('/increment_click', methods=['POST'])
def increment_click():
    data = request.json
    query_to_increment = data.get('query')
    platform = data.get('platform')

    if not query_to_increment:
        log_action('increment_click', 'No query provided')
        return jsonify({'error': 'No query provided'}), 400

    if not platform:
        log_action('increment_click', f'No platform provided for query: {query_to_increment}')
        return jsonify({'error': 'No platform provided'}), 400

    queries = load_queries()

    for q in queries:
        if q[0] == query_to_increment:
            q[1] += 1
            break
    else:
        log_action('increment_click', f'Query not found: {query_to_increment} on platform: {platform}')
        return jsonify({'error': 'Query not found'}), 404

    save_queries(queries)

    log_action('increment_click', f'Incremented click count for: {query_to_increment} on platform: {platform}')
    return jsonify({'message': 'Click count incremented successfully'}), 200
