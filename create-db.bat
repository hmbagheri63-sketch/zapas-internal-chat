@echo off
echo ╔═══════════════════════════════════╗
echo ║   PostgreSQL Database Setup       ║
echo ╚═══════════════════════════════════╝
echo.

REM Connect to PostgreSQL and create database
"C:\Program Files\PostgreSQL\16\bin\psql.exe" -U postgres -c "CREATE DATABASE zapas;"
"C:\Program Files\PostgreSQL\16\bin\psql.exe" -U postgres -c "CREATE USER zapas_user WITH PASSWORD 'zapas_pass_2026';"
"C:\Program Files\PostgreSQL\16\bin\psql.exe" -U postgres -c "GRANT ALL PRIVILEGES ON DATABASE zapas TO zapas_user;"

echo.
echo ✅ Database created successfully!
pause
