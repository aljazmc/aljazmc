#!/bin/bash

## Variables

#PROJECT_NAME=`echo ${PWD##*/}` ## PROJECT_NAME = parent directory
PROJECT_UID=$(id -u)
PROJECT_GID=$(id -g)

## Functions

clean() {

    ## Removes what installs, builds and test runs leave behind: the node
    ## container, node_modules, Yarn's files, the builds, the caches and
    ## docker-compose.yml. The image stays, as other projects share it:
    ## ./project.sh clean [-n], -n listing them only; without -n it prints
    ## nothing unless something fails. It works in the repository of this
    ## script whichever directory it runs from, and removes only files git
    ## ignores and does not track, so never a committed file, .env, .secrets or
    ## the editor's and Claude's files.
    local dry=""
    case "${1:-}" in
        "") ;;
        -n | --dry-run) dry=1 ;;
        *)
            echo "usage: ./project.sh clean [-n]" >&2
            exit 1
            ;;
    esac

    local root
    root=$(dirname "$(readlink -f "${BASH_SOURCE[0]}")")
    cd "$root" || exit 1
    if [[ "$(git rev-parse --show-toplevel 2> /dev/null)" != "$root" ]]; then
        echo "clean: $root is not the root of a git repository, nothing removed" >&2
        exit 1
    fi

    # whole folders, each only if git ignores it and tracks nothing in it
    local folders=(.cache .npm coverage node_modules .yarn/.cache .yarn/__virtual__ .yarn/berry .yarn/bin .yarn/cache .yarn/sdks .yarn/unplugged) folder
    for folder in packages/*/bin shared/*/bin packages/*/node_modules shared/*/node_modules; do
        if [[ -e "$folder" ]]; then
            folders+=("$folder")
        fi
    done

    # generated files anywhere else, by name
    local files=() file
    while IFS= read -r -d '' file; do
        case "${file##*/}" in
            *.d.ts | *.js | *.tgz | *.tsbuildinfo | .env.yarn | .node_repl_history | .pnp.cjs | .pnp.loader.mjs | build-state.yml | docker-compose.yml | install-state.gz | yarn.lock)
                files+=("$file")
                ;;
        esac
    done < <(git ls-files -z --others --ignored --exclude-standard -- . "${folders[@]/#/:!:}")

    local remove=()
    for folder in "${folders[@]}"; do
        [[ -e "$folder" ]] || continue
        if ! git check-ignore -q "$folder/"; then
            echo "clean: keeping $folder, git does not ignore it" >&2
        elif [[ -n "$(git ls-files -- "$folder")" ]]; then
            echo "clean: keeping $folder, git tracks files in it" >&2
        else
            remove+=("$folder")
        fi
    done
    remove+=("${files[@]}")

    if [[ -n "$dry" ]]; then
        if [[ -f docker-compose.yml ]] && command -v docker > /dev/null; then
            echo "would stop and remove the node container"
        fi
        for file in "${remove[@]}"; do
            echo "would remove $file"
        done
        return 0
    fi

    if [[ -f docker-compose.yml ]] && command -v docker > /dev/null; then
        docker compose --progress quiet down -v --remove-orphans
    fi
    for file in "${remove[@]}"; do
        rm -rf -- "$file"
    done

}

compose() {

if [[ ! -f docker-compose.yml ]]; then
    cat << EOF > docker-compose.yml
services:
    node:
        image: aljazmc/node-debian:26.15.0-20261217@sha256:42fc5441fdd133877610fce09da2e35891cb6c2f7eaf0cc1d9c27083d4af9da7
        working_dir: $PWD
        volumes:
            - .:$PWD
        environment:
            HOME:               $PWD
            NODE_AUTH_TOKEN:    \${NODE_AUTH_TOKEN:-}
            NODE_ENV:           development
            NODE_OPTIONS:       "--no-webstorage"
            NODE_NO_WARNINGS:   "1"
        network_mode: host
EOF
fi

}

composehack() {

    if  ! grep -q "user" "docker-compose.yml"; then
        echo "Adding user configuration line to docker-compose.yml for GNU/Linux users."
        sed -i "/working_dir\:/{s@^\( \+\)@\1user\: $PROJECT_UID\:$PROJECT_GID\n\1@}" docker-compose.yml
    fi

}

node() {

if [[ ! -f package.json ]]; then

    docker compose run --rm node yarn init

else

    docker compose run --rm node yarn install

fi

}

start() {

    compose

    if [[ "$OSTYPE" == "linux-gnu"* ]]; then

        composehack

    fi

    node

    docker compose run --rm node yarn c:all

#    docker compose run --rm node yarn c:formatero
#    docker compose run --rm node yarn formatero

#    docker compose run --rm node yarn c:lintero
#    docker compose run --rm node yarn lintero

#    docker compose run --rm node yarn c:monorepo
#    docker compose run --rm node yarn monorepo

#    docker compose run --rm node yarn c:testero
#    docker compose run --rm node yarn testero

}

if declare -F "$1" > /dev/null; then
    "$@"
else
    echo "Usage: $0 {start|clean [-n]|compose|composehack|node}"
    exit 1
fi
