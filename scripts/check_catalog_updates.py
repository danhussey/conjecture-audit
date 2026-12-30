"""Compare the live catalogue with the last editorial review on every clean checkout."""
import json
import os
from pathlib import Path
from urllib.request import Request, urlopen

DATA = Path(__file__).resolve().parents[1] / 'data'
INDEX = 'https://conjectures.claude.com/data/index.json'


def compare(baseline, live, audited):
    expected = {str(n) for audit in audited['audits'] for n in audit['conjecture_ids']}
    if expected != set(baseline):
        raise ValueError('Baseline must cover each published entry exactly once')
    current = {str(row['id']): row for row in live['conjectures']}
    changes = []
    for key in sorted(expected, key=int):
        if key not in current:
            changes.append(f'- #{key} missing from the live catalogue')
            continue
        entry = current[key]
        version = int(entry['current_version'])
        status = entry['status']
        old = baseline[key]
        if version != old['version'] or status != old['status']:
            changes.append(f"- #{key} reviewed v{old['version']}, now v{version}. Status changed: {status != old['status']}.")
    return changes


def main():
    with urlopen(Request(INDEX, headers={'User-Agent': 'conjecture-audit-watcher/2'}), timeout=45) as response:
        live = json.load(response)
    changes = compare(json.loads((DATA / 'catalog_state.json').read_text()), live,
                      json.loads((DATA / 'audits.json').read_text()))
    print('\n'.join(changes) or 'No upstream changes since review.')
    if os.environ.get('GITHUB_OUTPUT'):
        with open(os.environ['GITHUB_OUTPUT'], 'a') as output:
            print('changed=' + str(bool(changes)).lower(), file=output)
            if changes:
                print('report<<END_REPORT', *changes, 'END_REPORT', sep='\n', file=output)


if __name__ == '__main__':
    main()
