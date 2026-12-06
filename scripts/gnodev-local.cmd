@echo off
rem Local chain for Hindsight. Windows workaround: gno resolves packages from the
rem gno source tree, so the realm is copied into its examples folder first.
set GNOROOT=%USERPROFILE%\tools\gno-mainnet
set DEST=%GNOROOT%\examples\gno.land\r\charliewonders\hindsight
if not exist "%DEST%" mkdir "%DEST%"
copy /Y "%~dp0..\realm\*.gno" "%DEST%" >nul
copy /Y "%~dp0..\realm\gnomod.toml" "%DEST%" >nul
cd /d "%GNOROOT%\examples"
"%USERPROFILE%\tools\bin-mainnet\gnodev.exe" local -web-listener 127.0.0.1:8888 %* ./gno.land/r/charliewonders/hindsight
