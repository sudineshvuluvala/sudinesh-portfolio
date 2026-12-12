#!/usr/bin/env python3
"""Workspace wrapper that forwards CLI execution to AI-YouTube-Automation/run.py."""

import os
import subprocess
import sys
from pathlib import Path

PROJECT_DIR = Path(__file__).resolve().parent / "AI-YouTube-Automation"
VENV_PYTHON = PROJECT_DIR / ".venv" / "Scripts" / "python.exe"

if __name__ == "__main__":
    os.chdir(PROJECT_DIR)
    sys.path.insert(0, str(PROJECT_DIR))
    if VENV_PYTHON.exists() and Path(sys.executable).resolve() != VENV_PYTHON.resolve():
        proc = subprocess.run([str(VENV_PYTHON), str(PROJECT_DIR / "run.py"), *sys.argv[1:]])
        sys.exit(proc.returncode)
    else:
        from run import main

        sys.exit(main())
