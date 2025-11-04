import os
import sys
import subprocess

REMOVE_PATHS = [
    '{% if cookiecutter.database == "none" %} src/utils/database.ts {% endif %}',
    '{% if cookiecutter.message_queue != "kafka" %} src/loaders/kafkaLoader.ts {% endif %}',
    '{% if cookiecutter.message_queue != "kafka" %} src/utils/test/e2e/kafkaLoader.ts {% endif %}',
]

for path in REMOVE_PATHS:
    path = path.strip()
    if path and os.path.exists(path):
        if os.path.isdir(path):
            os.rmdir(path)
        else:
            os.unlink(path)

# Format using prettier
subprocess.run(["npx", "prettier", "--write", "."])
