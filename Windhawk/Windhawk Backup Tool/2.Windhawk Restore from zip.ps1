# Expand the archive into a temporary folder
$WindhawkArchive = "windhawk-config-archive.zip" # Your created backup archive

$TempDir = Join-Path $env:TEMP ([guid]::NewGuid())
New-Item -ItemType Directory -Path $TempDir | Out-Null

Expand-Archive -Path $WindhawkArchive -DestinationPath $TempDir 

# Copy the mods into the windhawk folder
$WindhawkDir = "$env:PROGRAMDATA\Windhawk"
$CollectedModsDir = Join-Path $TempDir "Mods"
Copy-Item "$CollectedModsDir\Engine\Mods" -Destination "$WindhawkDir\Engine\Mods" -Recurse -Force
Copy-Item "$CollectedModsDir\ModsSource" -Destination "$WindhawkDir\ModsSource" -Recurse -Force

# Copy the registry back
$CollectedRegDir = Join-Path $TempDir "Reg"
reg import "$CollectedRegDir\Engine-Mods.reg" | Out-Null
reg import "$CollectedRegDir\ENgine-ModsWritable.reg" | Out-Null

# Cleanup the created temporary folder
Remove-Item $TempDir -Recurse -Force -ErrorAction SilentlyContinue