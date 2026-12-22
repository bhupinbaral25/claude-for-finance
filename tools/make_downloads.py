"""Builds the download files in docs/downloads from the library folder.

Run: python tools/make_downloads.py
The same input always gives the same files.
"""
from pathlib import Path
import zipfile

ROOT = Path(__file__).resolve().parent.parent
LIB, OUT = ROOT / "library", ROOT / "docs" / "downloads"


def pack(name, files):
    with zipfile.ZipFile(OUT / name, "w", zipfile.ZIP_DEFLATED) as z:
        for arc, path in sorted(files):
            info = zipfile.ZipInfo(arc, (2026, 1, 1, 0, 0, 0))
            info.compress_type = zipfile.ZIP_DEFLATED
            info.external_attr = 0o644 << 16
            z.writestr(info, path.read_bytes())


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    text = (LIB / "script" / "New-Client.lf").read_text("ascii")
    (OUT / "New-Client.bat").write_bytes(text.replace("\n", "\r\n").encode("ascii"))
    pack("finance-skills.zip", [(f"{p.parent.name}/SKILL.md", p) for p in LIB.glob("skills/*/SKILL.md")])
    for p in LIB.glob("skills/*/SKILL.md"):  # one zip each, for upload to the Claude app
        pack(f"skill-{p.parent.name}.zip", [(f"{p.parent.name}/SKILL.md", p)])
    pack("finance-agents.zip", [(p.name, p) for p in LIB.glob("agents/*.md")])
    pack("client-templates.zip", [(p.name, p) for p in LIB.glob("templates/*")])


if __name__ == "__main__":
    main()
