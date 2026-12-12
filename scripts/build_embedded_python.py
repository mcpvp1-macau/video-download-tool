"""Build the tiny launcher against the Python library bundled in the app."""
from pathlib import Path
import shutil
import subprocess
import sys
import sysconfig

ROOT = Path(__file__).resolve().parents[1]
if len(sys.argv) != 2:
    raise SystemExit("Usage: python scripts/build_embedded_python.py '/path/Video Download Tool.app'")

app = Path(sys.argv[1]).expanduser().resolve()
runtime = app / "Contents/Resources/sidecar/darwin-arm64/douyin-dl-sidecar"
internal = runtime / "_internal"
library = internal / "libpython3.12.dylib"
if not library.is_file():
    raise SystemExit(f"Bundled Python library not found: {library}")

if sys.version_info[:2] != (3, 12):
    raise SystemExit("Building the embedded runtime requires Python 3.12")

stdlib = Path(sysconfig.get_paths()["stdlib"])
stdlib_target = internal / "lib/python3.12"
if stdlib_target.exists():
    shutil.rmtree(stdlib_target)
stdlib_target.parent.mkdir(parents=True, exist_ok=True)
shutil.copytree(
    stdlib,
    stdlib_target,
    ignore=shutil.ignore_patterns("site-packages", "__pycache__", "*.pyc"),
)

include = sysconfig.get_paths()["include"]
output = runtime / "embedded-python"
subprocess.run(
    [
        "clang",
        str(ROOT / "scripts/embedded-python.c"),
        f"-I{include}",
        f"-L{internal}",
        "-lpython3.12",
        "-Wl,-rpath,@executable_path/_internal",
        "-o",
        str(output),
    ],
    check=True,
)
print(output)
