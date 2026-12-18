import re
import sys
from pathlib import Path

VERSION = re.compile(r"\d+\.\d+\.\d+")
APP = re.compile(r"[a-z0-9][a-z0-9_-]*")
ALWAYS, PRESENT, OPTIONAL = "always", "present", "optional"


def spots(app: str, version: str) -> list[tuple[str, str, str, int, str]]:
    name = re.escape(app)
    return [
        ("k8s/deployment.yml", rf"(image: \S+/{name}:)\S+", rf"\g<1>{version}", 0, ALWAYS),
        ("k8s/deployment.yml", r'(- name: APP_VERSION\r?\n\s+value: )"[^"]*"', rf'\g<1>"{version}"', 0, OPTIONAL),
        ("app/core/config.py", r'(APP_VERSION: str = )"[^"]*"', rf'\g<1>"{version}"', 0, PRESENT),
        ("docker-compose.yml", r"([A-Z][A-Z0-9_]*_VERSION:-)\d+\.\d+\.\d+", rf"\g<1>{version}", 0, OPTIONAL),
        ("Cargo.toml", r'(\[package\][^\[]*?\bversion\s*=\s*)"[^"]*"', rf'\g<1>"{version}"', 1, PRESENT),
        ("Cargo.lock", rf'(name = "{name}"\r?\nversion = )"[^"]*"', rf'\g<1>"{version}"', 1, PRESENT),
        ("package.json", r'("version":\s*)"[^"]*"', rf'\g<1>"{version}"', 1, PRESENT),
        ("package-lock.json", r'(\A\{\s*"name":\s*"[^"]*",\s*"version":\s*)"[^"]*"', rf'\g<1>"{version}"', 1, PRESENT),
        ("package-lock.json", r'("packages":\s*\{\s*"":\s*\{\s*"name":\s*"[^"]*",\s*"version":\s*)"[^"]*"', rf'\g<1>"{version}"', 1, PRESENT),
        ("README.md", rf"(\S+/{name}:)\d+\.\d+\.\d+", rf"\g<1>{version}", 0, OPTIONAL),
        ("README.md", r"(- \*\*Version:\*\* )\d+\.\d+\.\d+", rf"\g<1>{version}", 0, OPTIONAL),
    ]


def main(version: str, app: str) -> int:
    if not VERSION.fullmatch(version):
        print(f"'{version}' is not a MAJOR.MINOR.PATCH version")
        return 1
    if not APP.fullmatch(app):
        print(f"'{app}' is not an application name")
        return 1
    texts: dict[Path, str] = {}
    originals: dict[Path, str] = {}
    for file, pattern, replacement, limit, rule in spots(app, version):
        path = Path(file)
        if not path.exists():
            if rule == ALWAYS:
                print(f"{file}: missing")
                return 1
            continue
        if path not in texts:
            with path.open(encoding="utf-8", newline="") as handle:
                texts[path] = originals[path] = handle.read()
        texts[path], count = re.subn(pattern, replacement, texts[path], count=limit)
        if not count and rule != OPTIONAL:
            print(f"{file}: no match for {pattern}")
            return 1
    for path, text in texts.items():
        if text == originals[path]:
            continue
        with path.open("w", encoding="utf-8", newline="") as handle:
            handle.write(text)
        print(f"{path}: {version}")
    return 0


if __name__ == "__main__":
    if len(sys.argv) != 3:
        print("usage: set_version.py <version> <application>")
        sys.exit(2)
    sys.exit(main(sys.argv[1], sys.argv[2]))
