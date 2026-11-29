#!/bin/bash
#
# Run CI on localhost with act: in aljazmc/node-alpine (see .actrc) and, if a
# job fails, all of it again in aljazmc/node-debian, as act itself can't fall
# back. A run that only passes there says so. GitHub runs the same workflow on
# ubuntu-latest.
#
# Arguments go to act, e.g. .github/act.sh -j coverage

cd "$(dirname "$0")/.." || exit 1

# run <alpine|debian> [argument...]
run() {

    local system=$1
    shift
    gh act -P "ubuntu-latest=aljazmc/node-$system:latest" "$@"

}

run alpine "$@"
code=$?
# done, or stopped with Ctrl+C
if [ "$code" -eq 0 ] || [ "$code" -gt 128 ]; then
    exit "$code"
fi

echo "FAILED in aljazmc/node-alpine (exit code $code), trying aljazmc/node-debian" >&2
run debian "$@"
code=$?
if [ "$code" -eq 0 ]; then
    echo "PASSED in aljazmc/node-debian, but FAILED in aljazmc/node-alpine" >&2
else
    echo "FAILED in aljazmc/node-alpine and aljazmc/node-debian" >&2
fi
exit "$code"
