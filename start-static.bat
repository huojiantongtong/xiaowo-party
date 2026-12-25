@echo off
setlocal
cd /d "%~dp0"

set "PY_EXE="
for %%I in (python.exe) do set "PY_EXE=%%~$PATH:I"
if not defined PY_EXE for %%I in (py.exe) do set "PY_EXE=%%~$PATH:I"
if not defined PY_EXE if exist "%LOCALAPPDATA%\Programs\Python\Python313\python.exe" set "PY_EXE=%LOCALAPPDATA%\Programs\Python\Python313\python.exe"

if not defined PY_EXE (
  echo Python 3 was not found. Install Python 3, or use any static file server.
  echo You can also upload this folder to a static host directly.
  pause
  exit /b 1
)

echo.
echo Xiao Wo Pai Dui - static edition local preview
echo Open: http://127.0.0.1:8080/
echo Keep this window open. Press Ctrl+C to stop.
echo.
"%PY_EXE%" -m http.server 8080 --bind 127.0.0.1
echo.
pause
