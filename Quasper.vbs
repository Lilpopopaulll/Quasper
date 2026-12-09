' Lance Quasper sans terminal (fenêtre cachée), chemins relatifs au dossier du script.
Set fso = CreateObject("Scripting.FileSystemObject")
Set sh = CreateObject("WScript.Shell")
dossier = fso.GetParentFolderName(WScript.ScriptFullName)
sh.CurrentDirectory = dossier
exe = dossier & "\node_modules\electron\dist\electron.exe"
sh.Run """" & exe & """ """ & dossier & """", 0, False
