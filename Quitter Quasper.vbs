' Ferme Quasper : relance l'appli avec --quit, l'instance en cours s'arrete.
Set fso = CreateObject("Scripting.FileSystemObject")
Set sh = CreateObject("WScript.Shell")
dossier = fso.GetParentFolderName(WScript.ScriptFullName)
sh.CurrentDirectory = dossier
exe = dossier & "\node_modules\electron\dist\electron.exe"
sh.Run """" & exe & """ """ & dossier & """ --quit", 0, False
