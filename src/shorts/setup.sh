#!/bin/bash
# 제작 도구 설치(약 1~2분). 작업 폴더: $SHORTS_WORK (기본 ~/.cache/shorts)
set -e
W=${SHORTS_WORK:-$HOME/.cache/shorts}; mkdir -p "$W"; cd "$W"
[ -x py/bin/python ] || python3 -m venv py
py/bin/pip install -q supertonic==1.3.1 faster-whisper==1.2.1 soundfile numpy
[ -d node_modules/@fontsource/do-hyeon ] || { [ -f package.json ] || npm init -y >/dev/null; npm i --silent @fontsource/black-han-sans @fontsource/do-hyeon; }
echo "SETUP OK $W"
