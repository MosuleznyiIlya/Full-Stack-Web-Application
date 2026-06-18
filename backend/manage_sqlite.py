#!/usr/bin/env python
import os
import sys
import tempfile


def main() -> None:
    deps_path = os.path.join(os.path.dirname(__file__), ".deps")
    if os.path.isdir(deps_path):
        sys.path.insert(0, deps_path)

    os.environ.setdefault("DJANGO_SETTINGS_MODULE", "config.settings")
    os.environ.setdefault("USE_SQLITE", "True")
    os.environ.setdefault(
        "SQLITE_NAME",
        os.path.join(tempfile.gettempdir(), "task_management_dev.sqlite3"),
    )

    from django.core.management import execute_from_command_line

    execute_from_command_line(sys.argv)


if __name__ == "__main__":
    main()
