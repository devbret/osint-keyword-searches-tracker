from flask import Blueprint, abort, send_from_directory

from config import BASE_DIR, FRONTEND_FILES

frontend_bp = Blueprint('frontend_bp', __name__)


@frontend_bp.route('/', defaults={'filename': 'index.html'})
@frontend_bp.route('/<path:filename>')
def frontend(filename):
    if filename not in FRONTEND_FILES:
        abort(404)
    return send_from_directory(BASE_DIR, filename)
