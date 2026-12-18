"""Run npm run build, then python3 wordpress/package.py from the project root."""
from pathlib import Path
import re
from zipfile import ZipFile, ZIP_DEFLATED

with ZipFile('srifix-studios.zip', 'w', ZIP_DEFLATED) as archive:
    archive.write('wordpress/srifix-studios.php', 'srifix-studios/srifix-studios.php')
    for path in sorted(Path('dist').rglob('*')):
        if not path.is_file() or path.name == '_redirects':
            continue
        data = path.read_bytes()
        if path.suffix == '.js':
            # Resolve public images from the plugin module, even on deep links.
            data = re.sub(rb'"/((?:assets|figma)/[^"]+)"', rb'new URL("../\1",import.meta.url).href', data)
        elif path.suffix == '.css':
            data = data.replace(b'url(/assets/', b'url(../assets/').replace(b'url(/figma/', b'url(../figma/')
        archive.writestr('srifix-studios/' + path.as_posix(), data)
