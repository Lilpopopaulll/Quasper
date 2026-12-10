# Installeur de Quasper (Windows PowerShell 5.1)
# Étapes : Node.js -> npm install -> vérification de Claude Code -> raccourcis -> lancement.
# Lancement conseillé : double-clic sur « Installer Quasper.cmd ».

$ErrorActionPreference = 'Stop'

function Titre($texte)  { Write-Host ''; Write-Host "== $texte" -ForegroundColor Cyan }
function Ok($texte)     { Write-Host "   [OK] $texte" -ForegroundColor Green }
function Info($texte)   { Write-Host "   $texte" }
function Alerte($texte) { Write-Host "   [!] $texte" -ForegroundColor Yellow }
function Echec($texte)  { Write-Host ''; Write-Host "   [ERREUR] $texte" -ForegroundColor Red }

# Recharge le PATH de la session (utile juste après l'installation de Node.js).
function Recharger-Path {
    $machine = [Environment]::GetEnvironmentVariable('Path', 'Machine')
    $user    = [Environment]::GetEnvironmentVariable('Path', 'User')
    $env:Path = "$machine;$user"
}

# Retourne $true si Node.js 18 ou plus est disponible.
function Node-Ok {
    $cmd = Get-Command node -ErrorAction SilentlyContinue
    if (-not $cmd) { return $false }
    try {
        $v = (& node --version) -replace '^v', ''
        return ([int]($v.Split('.')[0]) -ge 18)
    } catch {
        return $false
    }
}

Write-Host ''
Write-Host '   Installation de Quasper' -ForegroundColor White
Write-Host '   -----------------------'

# 1. Dossier du script
$dossier = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $dossier
Info "Dossier : $dossier"

# 2. Node.js
Titre 'Étape 1/5 : Node.js (version 18 ou plus)'
if (Node-Ok) {
    Ok ("Node.js " + (& node --version) + " est déjà installé.")
} else {
    $winget = Get-Command winget -ErrorAction SilentlyContinue
    if ($winget) {
        Info 'Node.js est absent ou trop ancien : installation via winget (patiente quelques minutes)...'
        try {
            & winget install -e --id OpenJS.NodeJS.LTS --accept-source-agreements --accept-package-agreements
        } catch {
            Alerte "winget a signalé un problème : $($_.Exception.Message)"
        }
        Recharger-Path
        if (Node-Ok) {
            Ok ("Node.js " + (& node --version) + " est installé.")
        } else {
            Echec 'Node.js reste introuvable après l''installation.'
            Info 'Installe-le à la main depuis https://nodejs.org (version LTS), puis relance cet installeur.'
            exit 1
        }
    } else {
        Echec 'Node.js (version 18 ou plus) est nécessaire et winget n''est pas disponible.'
        Info 'Télécharge et installe la version LTS depuis https://nodejs.org, puis relance cet installeur.'
        exit 1
    }
}

# 3. Dépendances
Titre 'Étape 2/5 : installation des dépendances (npm install)'
Info 'Cela peut prendre une minute ou deux (Electron est volumineux)...'
& npm install
if ($LASTEXITCODE -ne 0) {
    Echec 'npm install a échoué. Vérifie ta connexion internet puis relance l''installeur.'
    Info 'Si le problème persiste, copie le message d''erreur affiché ci-dessus pour demander de l''aide.'
    exit 1
}
Ok 'Dépendances installées.'

# 4. Claude Code
Titre 'Étape 3/5 : Claude Code'
$claudeTrouve = $false
if (Get-Command claude -ErrorAction SilentlyContinue) { $claudeTrouve = $true }
if (-not $claudeTrouve -and (Test-Path (Join-Path $env:USERPROFILE '.local\bin\claude.exe'))) { $claudeTrouve = $true }
if (-not $claudeTrouve -and (Test-Path (Join-Path $env:APPDATA 'npm\claude.cmd'))) { $claudeTrouve = $true }
if ($claudeTrouve) {
    Ok 'Claude Code est installé.'
    Info 'Si ce n''est pas déjà fait, ouvre un terminal, tape « claude » et connecte-toi avec ton compte.'
} else {
    Alerte 'Claude Code est introuvable. Quasper en a besoin pour fonctionner.'
    Info 'Dans PowerShell, tape :   irm https://claude.ai/install.ps1 | iex'
    Info 'Puis tape :   claude   et connecte-toi avec ton compte (Pro ou Max).'
    Info 'Tu peux terminer l''installation de Quasper maintenant et faire cela ensuite.'
}

# 5. Raccourcis
Titre 'Étape 4/5 : raccourcis'
$vbs = Join-Path $dossier 'Quasper.vbs'
$wscript = Join-Path $env:WINDIR 'System32\wscript.exe'
$electron = Join-Path $dossier 'node_modules\electron\dist\electron.exe'

function Creer-Raccourci($dossierCible) {
    $lnk = Join-Path $dossierCible 'Quasper.lnk'
    $sh = New-Object -ComObject WScript.Shell
    $s = $sh.CreateShortcut($lnk)
    $s.TargetPath = $wscript
    $s.Arguments = '"' + $vbs + '"'
    $s.WorkingDirectory = $dossier
    $s.Description = 'Quasper'
    if (Test-Path $electron) { $s.IconLocation = "$electron,0" }
    $s.Save()
    return $lnk
}

try {
    $menu = Creer-Raccourci ([Environment]::GetFolderPath('Programs'))
    Ok "Raccourci créé dans le menu Démarrer : $menu"
} catch {
    Alerte "Raccourci du menu Démarrer non créé : $($_.Exception.Message)"
}

$rep = Read-Host '   Ajouter aussi un raccourci sur le Bureau ? (O/N)'
if ($rep -match '^[oOyY]') {
    try {
        $bureau = Creer-Raccourci ([Environment]::GetFolderPath('Desktop'))
        Ok "Raccourci créé sur le Bureau : $bureau"
    } catch {
        Alerte "Raccourci du Bureau non créé : $($_.Exception.Message)"
    }
}

# 6. Lancement
Titre 'Étape 5/5 : lancement de Quasper'
Start-Process -FilePath $wscript -ArgumentList ('"' + $vbs + '"')
Ok 'Quasper est lancé.'

Write-Host ''
Write-Host '   Installation terminée !' -ForegroundColor Green
Write-Host ''
Info 'Pour utiliser Quasper :'
Info ' - Cherche son icône près de l''horloge (parfois cachée dans la flèche ^ des icônes cachées).'
Info ' - Ctrl+M ou Alt+X : analyse l''écran et affiche la réponse.'
Info ' - Ctrl+I ou Alt+W : affiche ou masque la mini-fenêtre.'
Info ' - Pour quitter : double-clique sur « Quitter Quasper.vbs » dans ce dossier. Le reste est dans le README.'
Write-Host ''
