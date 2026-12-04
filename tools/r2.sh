#!/bin/bash
clear
python3 tools/r2.py 2>&1 | cut -c1-200
