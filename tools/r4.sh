#!/bin/bash
clear
python3 tools/r4.py "$1" 2>&1 | cut -c1-230
