import os
from flask import Flask
from flask_cors import CORS
from config import Config, config_by_name, db
from routes import api_bp

def create_app(config_name=None):
    """
    Application factory to initialize Flask, CORS, SQLAlchemy,
    and automatically create database tables on startup.
    """
    app = Flask(__name__)

    if config_name is None:
        config_name = os.environ.get('FLASK_ENV', 'development')

    config_class = config_by_name.get(config_name, Config)
    app.config.from_object(config_class)

    print("Database Path:", app.config["SQLALCHEMY_DATABASE_URI"])

    # Initialize Flask-CORS
    CORS(app)

    # Initialize SQLAlchemy database extension
    db.init_app(app)

    # Register Blueprint
    app.register_blueprint(api_bp)
    
    # Automatically create database tables within application context
    with app.app_context():
        try:
            import models  # noqa: F401
        except ImportError:
            pass
        db.create_all()

    return app

# Expose app and db instances
app = create_app()

if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=int(os.environ.get("PORT", 5000)),
        debug=app.config.get("DEBUG", True),
    )
