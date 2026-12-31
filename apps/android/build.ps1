# Builds Baby-Smash-Android.apk with only the Android SDK and the Java that comes with Android Studio.
# Usage: .\build.ps1 -KeyFolder <folder with baby-smash.jks and password.txt> -Out <empty work folder>
# Never put the key folder in the repository.
param([Parameter(Mandatory)][string]$KeyFolder, [Parameter(Mandatory)][string]$Out,
  [string]$Sdk = "$env:LOCALAPPDATA\Android\Sdk", [string]$Java = 'C:\Program Files\Android\Android Studio\jbr')
$ErrorActionPreference = 'Stop'
function Invoke-Tool { $exe, $rest = $args; & $exe @rest; if ($LASTEXITCODE) { throw "$exe failed" } }
$env:JAVA_HOME = $Java
$bin = "$Java\bin"; $tools = "$Sdk\build-tools\34.0.0"; $jar = "$Sdk\platforms\android-34\android.jar"
$root = Split-Path (Split-Path $PSScriptRoot)
foreach ($d in 'game\assets', 'gen', 'classes') { New-Item -ItemType Directory "$Out\$d" | Out-Null }
Copy-Item "$root\index.html", "$root\CREDITS.txt", "$root\assets" "$Out\game\assets" -Recurse
Invoke-Tool "$tools\aapt2.exe" compile --dir "$PSScriptRoot\res" -o "$Out\res.zip"
Invoke-Tool "$tools\aapt2.exe" link -I $jar --manifest "$PSScriptRoot\AndroidManifest.xml" --java "$Out\gen" -o "$Out\base.apk" "$Out\res.zip"
Invoke-Tool "$bin\javac.exe" -nowarn --release 11 -cp $jar -d "$Out\classes" "$PSScriptRoot\src\MainActivity.java"
$classes = @(Get-ChildItem "$Out\classes" -Recurse -Filter *.class | ForEach-Object FullName)
Invoke-Tool "$tools\d8.bat" --release --min-api 24 --lib $jar --output $Out @classes
Invoke-Tool "$bin\jar.exe" uf "$Out\base.apk" -C $Out classes.dex -C "$Out\game" assets # not aapt2 -A: on Windows it writes broken folder names
Invoke-Tool "$tools\zipalign.exe" -f 4 "$Out\base.apk" "$Out\aligned.apk"
Invoke-Tool "$tools\apksigner.bat" sign --ks "$KeyFolder\baby-smash.jks" --ks-pass "file:$KeyFolder\password.txt" --out "$Out\Baby-Smash-Android.apk" "$Out\aligned.apk"
Invoke-Tool "$tools\apksigner.bat" verify "$Out\Baby-Smash-Android.apk"
Get-Item "$Out\Baby-Smash-Android.apk" | Select-Object Name, Length
