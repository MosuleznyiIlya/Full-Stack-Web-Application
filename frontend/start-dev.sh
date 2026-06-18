#!/bin/bash
cd "$(dirname "$0")"
npm install
cp .env.example .env
npm run dev
