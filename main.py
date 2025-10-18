# main.py

import os
import sys
from frontend_app import app

if __name__ == "__main__":
    if os.environ.get("FLASK_ENV") == "development":
        app.config["TESTING"] = True
        app.config["DEBUG"] = True

    if not app.config["TESTING"]:
        app.run(host="0.0.0.0", port=int(os.environ.get("PORT", "5000")), threaded=True)
    else:
        tester = app.test_client()
        sys.exit(tester.run())