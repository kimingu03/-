@echo off
cd /d "%~dp0"
copy /b "EchoLoop.exe.part1"+"EchoLoop.exe.part2"+"EchoLoop.exe.part3"+"EchoLoop.exe.part4" "EchoLoop.exe"
if errorlevel 1 (echo FAILED) else (echo OK - run EchoLoop.exe)
pause
