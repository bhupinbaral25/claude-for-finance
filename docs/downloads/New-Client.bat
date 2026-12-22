@echo off
setlocal EnableExtensions DisableDelayedExpansion
title New client folder
rem Work out the folder this file sits in before turning on delayed expansion.
set "BASE=%~dp0Firm"
setlocal EnableDelayedExpansion

echo.
echo  This makes a tidy folder for one client and one month.
echo  It never deletes or overwrites anything.
echo.

:ask_client
set "CODE="
set /p "CODE=Client code, such as Client-A: "
call :check CODE
if defined PROBLEM (
  echo.
  echo  Sorry, that client code will not work. !PROBLEM!
  echo.
  goto ask_client
)

:ask_month
set "MONTH="
set /p "MONTH=Month, such as 2083-09: "
call :check MONTH
if defined PROBLEM (
  echo.
  echo  Sorry, that month will not work. !PROBLEM!
  echo.
  goto ask_month
)

set "CLIENT=!BASE!\!CODE!"
set "BILLS=!CLIENT!\01_Original\!MONTH!\Bills"
set "FAILED="

call :make "_Reference"
call :make "!CODE!\01_Original\!MONTH!\Bills"
call :make "!CODE!\01_Original\!MONTH!\Bank"
call :make "!CODE!\01_Original\!MONTH!\Other"
call :make "!CODE!\02_Working"
call :make "!CODE!\03_Versions"
call :make "!CODE!\04_Documents"
call :make "!CODE!\05_Final"
call :make "!CODE!\.claude"
if defined FAILED goto failed

if not exist "!CLIENT!\.claude\settings.json" call :write_settings
if not exist "!CLIENT!\CLAUDE.md" call :write_claude
if not exist "!CLIENT!\STATUS.md" call :write_status
if not exist "!CLIENT!\CHANGELOG.md" call :write_changelog

echo.
echo  Done. The client folder is here:
echo  !CLIENT!
echo.
echo  The Bills folder for !MONTH! will open now. Drag your bills into it.
echo.
start "" "!BILLS!"
pause
exit /b 0

:failed
echo.
echo  A folder could not be made: !FAILED!
echo  Nothing was deleted. Check that you can save files in this place, then try again.
echo.
pause
exit /b 1

:check
rem Sets PROBLEM when the value is empty, too long, reserved or has other characters.
set "PROBLEM="
set "VALUE=!%~1!"
if not defined VALUE (
  set "PROBLEM=Please type something."
  exit /b
)
for /f "eol=A delims=ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-" %%X in ("!VALUE!") do set "PROBLEM=Use only letters, numbers and hyphens, with no spaces."
if defined PROBLEM exit /b
if not "!VALUE:~40,1!"=="" set "PROBLEM=Please use 40 characters or fewer."
for %%R in (CON PRN AUX NUL COM1 COM2 COM3 COM4 COM5 COM6 COM7 COM8 COM9 LPT1 LPT2 LPT3 LPT4 LPT5 LPT6 LPT7 LPT8 LPT9) do if /i "!VALUE!"=="%%R" set "PROBLEM=Windows keeps that name for itself. Please choose another."
exit /b

:make
rem The part after Firm is safe text, so special characters in the path above it cannot break this.
set "TARGET=!BASE!\%~1"
if exist "!TARGET!\" exit /b
mkdir "!TARGET!" 2>nul
if not exist "!TARGET!\" set "FAILED=!TARGET!"
exit /b

:write_settings
set "F=!CLIENT!\.claude\settings.json"
>"!F!" echo {
>>"!F!" echo   "permissions": {
>>"!F!" echo     "defaultMode": "default",
>>"!F!" echo     "deny": [
>>"!F!" echo       "Edit(/01_Original/**)",
>>"!F!" echo       "Edit(/05_Final/**)"
>>"!F!" echo     ]
>>"!F!" echo   }
>>"!F!" echo }
exit /b

:write_claude
set "F=!CLIENT!\CLAUDE.md"
>"!F!" echo # !CODE!
>>"!F!" echo(
>>"!F!" echo ## Rules
>>"!F!" echo - Work only inside this client folder.
>>"!F!" echo - Never edit, move, rename or delete anything in 01_Original or 05_Final.
>>"!F!" echo - Before changing any Excel file, save a numbered copy in 03_Versions.
>>"!F!" echo - After each change, list every changed cell: sheet, cell, old value, new value, reason.
>>"!F!" echo - Use formulas for totals. Never type a calculated number.
>>"!F!" echo - Never change a formula unless I ask for that change.
>>"!F!" echo - If a figure is missing or unclear, write UNCLEAR and ask me. Do not guess.
>>"!F!" echo - Stop for my approval after each stage.
>>"!F!" echo - Do not submit, send or delete anything.
>>"!F!" echo(
>>"!F!" echo ## Folders
>>"!F!" echo - 01_Original: files as received, one folder for each month.
>>"!F!" echo - 02_Working: the Excel files Claude may edit.
>>"!F!" echo - 03_Versions: numbered copies made before each change.
>>"!F!" echo - 04_Documents: contracts, workflow and checklists.
>>"!F!" echo - 05_Final: approved files. Only I put files here.
>>"!F!" echo(
>>"!F!" echo ## Facts to fill in
>>"!F!" echo - Business: [type of business]
>>"!F!" echo - Dates: [BS or AD]
>>"!F!" echo - Currency and number format: [NPR, no decimals]
>>"!F!" echo - Main workbook: [02_Working/file name.xlsx]
exit /b

:write_status
set "F=!CLIENT!\STATUS.md"
>"!F!" echo # Status of !CODE!
>>"!F!" echo(
>>"!F!" echo ## Done
>>"!F!" echo - Folder made for !MONTH!
>>"!F!" echo(
>>"!F!" echo ## Pending
>>"!F!" echo - Put the files for !MONTH! in 01_Original
>>"!F!" echo(
>>"!F!" echo ## Questions
>>"!F!" echo - None yet
>>"!F!" echo(
>>"!F!" echo ## Next step
>>"!F!" echo - Start Claude Code in this folder
exit /b

:write_changelog
set "F=!CLIENT!\CHANGELOG.md"
>"!F!" echo # Change log of !CODE!
>>"!F!" echo(
>>"!F!" echo Each line: version, date, file, what changed, reason, checked by.
>>"!F!" echo(
exit /b
