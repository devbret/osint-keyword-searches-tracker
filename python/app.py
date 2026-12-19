from flask import Flask

import activity_logger
import data_store
from frontend_routes import frontend_bp
from query_routes import query_bp
from stats_routes import stats_bp

app = Flask(__name__)
app.config['TRUSTED_HOSTS'] = ['localhost', '127.0.0.1']

data_store.ensure_queries_file()
data_store.ensure_log_file()
activity_logger.setup_logging()

app.register_blueprint(query_bp)
app.register_blueprint(stats_bp)
app.register_blueprint(frontend_bp)

if __name__ == '__main__':
    app.run(port=5501)
