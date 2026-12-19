import logging

from config import LOG_FILE_PATH


class CsvFormatter(logging.Formatter):
    def __init__(self):
        super().__init__()
        self.datefmt = '%Y-%m-%d %H:%M:%S'

    def format(self, record):
        record.asctime = self.formatTime(record, self.datefmt)
        return f'{record.asctime},{record.action_type},{record.action_details}'


logger = logging.getLogger('activity_logger')


def setup_logging():
    logger.setLevel(logging.INFO)
    handler = logging.FileHandler(LOG_FILE_PATH)
    handler.setFormatter(CsvFormatter())
    logger.addHandler(handler)


def log_action(action_type, action_details):
    logger.info('', extra={'action_type': action_type, 'action_details': action_details})
