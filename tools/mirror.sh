#!/bin/sh
# Copy the GitHub release files the download page links to into Tomcat's
# download webapp, so they are served from this site too.
#   mirror.sh LIST DIR [--dry-run] [--prune] [--disk DISKDIR]
# LIST: one file per line, "<owner> <repo> <tag> <name> <sha256>" (made by
# tools/mirror-list.mjs). Each file lands in DIR/<repo>/<tag>/<name>, and only
# after its SHA-256 matches. Files already in place are skipped.
# --dry-run  only list what would be fetched, pruned or linked
# --prune    remove DIR/<repo>/<tag> folders of listed repos whose tag is no
#            longer listed (files directly in DIR are never touched)
# --disk     DISKDIR is the DISK store of FAPI/APIP. Every file in DIR is
#            hard-linked there as DISKDIR/d[0:2]/d[2:4]/d[4:6]/d[6:8]/<DID>,
#            DID = sha256(sha256(file)), so apps can GET it by DID while the
#            bytes are stored once. A separate identical copy already at the
#            DID path is replaced by the link. Pruning a tag leaves its DISK
#            link, so a DID keeps working. DIR and DISKDIR must be on one
#            filesystem.
set -eu

usage() { echo "usage: $0 LIST DIR [--dry-run] [--prune] [--disk DISKDIR]" >&2; exit 2; }
[ $# -ge 2 ] || usage
LIST=$1
DIR=$2
shift 2
DRY=
PRUNE=
DISK=
while [ $# -gt 0 ]; do
    case "$1" in
        --dry-run) DRY=1 ;;
        --prune) PRUNE=1 ;;
        --disk) [ $# -ge 2 ] || usage; DISK=$2; shift ;;
        *) usage ;;
    esac
    shift
done
[ -f "$LIST" ] || { echo "no list: $LIST" >&2; exit 1; }
[ -d "$DIR" ] || { echo "no folder: $DIR" >&2; exit 1; }
if [ -n "$DISK" ]; then
    [ -d "$DISK" ] || { echo "no DISK folder: $DISK" >&2; exit 1; }
    command -v xxd >/dev/null || { echo "xxd is needed for --disk" >&2; exit 1; }
    [ "$(stat -c %d "$DIR")" = "$(stat -c %d "$DISK")" ] ||
        { echo "$DIR and $DISK are on different filesystems" >&2; exit 1; }
fi

sha() { sha256sum "$1" | cut -d' ' -f1; }

# A field must be one plain path segment.
safe() {
    case "$1" in
        ''|.|..|*/*) return 1 ;;
    esac
}

fetched=0
kept=0
failed=0
while read -r owner repo tag name hash; do
    [ -z "${owner:-}" ] && continue
    case "$owner" in \#*) continue ;; esac
    if ! safe "$owner" || ! safe "$repo" || ! safe "$tag" || ! safe "$name" || [ ${#hash} -ne 64 ]; then
        echo "BAD LINE: $owner $repo $tag $name $hash" >&2
        failed=$((failed + 1))
        continue
    fi
    dest="$DIR/$repo/$tag/$name"
    if [ -f "$dest" ] && [ "$(sha "$dest")" = "$hash" ]; then
        kept=$((kept + 1))
        continue
    fi
    url="https://github.com/$owner/$repo/releases/download/$tag/$name"
    if [ -n "$DRY" ]; then
        echo "would fetch $repo/$tag/$name"
        fetched=$((fetched + 1))
        continue
    fi
    echo "fetch $repo/$tag/$name"
    mkdir -p "$DIR/$repo/$tag"
    if ! curl -fsSL --retry 3 --connect-timeout 20 -o "$dest.part" "$url"; then
        echo "FAILED to download $url" >&2
        rm -f "$dest.part"
        failed=$((failed + 1))
        continue
    fi
    got=$(sha "$dest.part")
    if [ "$got" != "$hash" ]; then
        echo "FAILED: SHA-256 of $repo/$tag/$name is $got, expected $hash" >&2
        rm -f "$dest.part"
        failed=$((failed + 1))
        continue
    fi
    chmod 644 "$dest.part"
    mv -f "$dest.part" "$dest"
    fetched=$((fetched + 1))
done < "$LIST"

if [ -n "$PRUNE" ]; then
    for repo in $(awk '!/^#/ && NF {print $2}' "$LIST" | sort -u); do
        [ -d "$DIR/$repo" ] || continue
        for tagdir in "$DIR/$repo"/*/; do
            [ -d "$tagdir" ] || continue
            tag=$(basename "$tagdir")
            if ! awk -v r="$repo" -v t="$tag" '$2 == r && $3 == t {found = 1} END {exit !found}' "$LIST"; then
                if [ -n "$DRY" ]; then
                    echo "would prune $repo/$tag"
                else
                    echo "prune $repo/$tag"
                    rm -rf "$DIR/$repo/$tag"
                fi
            fi
        done
    done
fi

echo "mirror: $fetched ${DRY:+to }fetch, $kept already in place, $failed failed"

if [ -n "$DISK" ]; then
    linked=0
    replaced=0
    known=0
    clash=0
    FILES=$(mktemp)
    trap 'rm -f "$FILES"' EXIT
    find "$DIR" -type f ! -name '.*' ! -name '*.part' > "$FILES"
    while IFS= read -r f; do
        # A second link means it was linked already: skip the hashing.
        if [ "$(stat -c %h "$f")" -gt 1 ]; then
            known=$((known + 1))
            continue
        fi
        did=$(sha "$f" | xxd -r -p | sha256sum | cut -d' ' -f1)
        d=$(echo "$did" | cut -c1-2)/$(echo "$did" | cut -c3-4)/$(echo "$did" | cut -c5-6)/$(echo "$did" | cut -c7-8)
        target="$DISK/$d/$did"
        rel=${f#"$DIR"/}
        if [ ! -e "$target" ]; then
            if [ -n "$DRY" ]; then
                echo "would link $rel -> DISK $did"
            else
                mkdir -p "$DISK/$d"
                ln "$f" "$target"
            fi
            linked=$((linked + 1))
        elif cmp -s "$f" "$target"; then
            # If the DISK copy is already linked to another download file with the
            # same bytes, join this file to it instead; otherwise each run would
            # move the link from one file to the other.
            if [ "$(stat -c %h "$target")" -gt 1 ]; then
                from=$target
                to=$f
            else
                from=$f
                to=$target
            fi
            if [ -n "$DRY" ]; then
                echo "would replace the separate copy of $rel ($did) with a link"
            else
                ln "$from" "$to.link.$$"
                mv -f "$to.link.$$" "$to"
            fi
            replaced=$((replaced + 1))
        else
            echo "CLASH: DISK $did differs from $rel; left alone" >&2
            clash=$((clash + 1))
        fi
    done < "$FILES"
    if [ -n "$DRY" ]; then
        echo "disk: $linked to link, $replaced copies to replace, $known already linked, $clash clashes"
    else
        echo "disk: $linked linked, $replaced copies replaced, $known already linked, $clash clashes"
    fi
fi

[ "$failed" -eq 0 ]
