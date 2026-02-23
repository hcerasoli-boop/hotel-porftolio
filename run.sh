#!/bin/bash
export PATH="$PWD/.local_node/node-v20.11.1-darwin-arm64/bin:$PATH"
export npm_config_cache="$PWD/.npm-cache"
npm run dev
