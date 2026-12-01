param([int]$Port = 3400)
$ErrorActionPreference = 'Stop'
$localPython = Join-Path $PSScriptRoot '..\InvoiceLens\.venv\Scripts\python.exe'
if (Test-Path -LiteralPath $localPython) {
    & $localPython (Join-Path $PSScriptRoot 'serve.py') --port $Port
} else {
    python (Join-Path $PSScriptRoot 'serve.py') --port $Port
}
