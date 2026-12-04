#!/bin/bash
clear
python3 tools/r3.py "$1" "$2" 2>&1 | cut -c1-230
