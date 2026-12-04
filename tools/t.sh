#!/bin/bash
clear
timeout 150 python3 tools/r3.py ICofruVouobPCEYUWiVrBUUCcng2 ${1:-tools/test.rules} 2>&1 | cut -c1-230
echo FIN
