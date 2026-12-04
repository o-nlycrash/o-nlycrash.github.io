#!/bin/bash
clear
python3 tools/r.py "$1" 2>&1 | cut -c1-260
