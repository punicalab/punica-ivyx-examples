#!/bin/sh
# Fetch the three AWS RoboMaker worlds this example makes places from.
# Each is MIT-0; only its models, its world files and its licence are kept.
set -eu
here="$(cd "$(dirname "$0")" && pwd)"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT

fetch() { # name, repository, commit
  [ -d "$here/$1/models" ] && { echo "$1 is already here"; return; }
  git clone --quiet --branch ros2 "https://github.com/aws-robotics/$2.git" "$tmp/$1"
  git -C "$tmp/$1" checkout --quiet "$3"
  mkdir -p "$here/$1"
  cp -R "$tmp/$1/models" "$tmp/$1/worlds" "$tmp/$1/LICENSE" "$here/$1/"
  echo "$1 fetched at $3"
}

fetch small-warehouse aws-robomaker-small-warehouse-world ee0af73
fetch bookstore aws-robomaker-bookstore-world f5a2aaa
fetch small-house aws-robomaker-small-house-world ff9631c
