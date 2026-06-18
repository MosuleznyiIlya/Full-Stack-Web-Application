Set-Location $PSScriptRoot

$env:PYTHONPATH = ".deps"
$env:USE_SQLITE = "True"
$env:SQLITE_NAME = "$env:TEMP\task_management_dev.sqlite3"
$log = "$env:TEMP\task_management_backend.log"

"Starting backend from $PSScriptRoot" | Out-File -FilePath $log -Encoding utf8
"Python: $(Get-Command python -ErrorAction SilentlyContinue)" | Out-File -FilePath $log -Append -Encoding utf8
python manage.py runserver 127.0.0.1:8000 --noreload *>> $log
