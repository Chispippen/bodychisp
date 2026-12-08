' BodyChisp — Lanzador Silencioso de Escritorio Windows
Option Explicit

Dim fso, shell, appDir, http, serverUp, edgePath
Set fso = CreateObject("Scripting.FileSystemObject")
Set shell = CreateObject("WScript.Shell")
appDir = fso.GetParentFolderName(WScript.ScriptFullName)

' Verificar si el servidor BodyChisp ya está activo en localhost:4173
serverUp = False
On Error Resume Next
Set http = CreateObject("MSXML2.ServerXMLHTTP.6.0")
http.setTimeouts 400, 400, 400, 400
http.Open "GET", "http://localhost:4173/api/info", False
http.Send
If Err.Number = 0 And http.Status = 200 Then
  serverUp = True
End If
On Error GoTo 0

If Not serverUp Then
  shell.CurrentDirectory = appDir
  shell.Run "cmd.exe /c node """ & appDir & "\server.mjs""", 0, False
  WScript.Sleep 650
End If

' Abrir en modo ventana de aplicación nativa (Edge App Mode) o navegador predeterminado
edgePath = "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
If Not fso.FileExists(edgePath) Then
  edgePath = "C:\Program Files\Microsoft\Edge\Application\msedge.exe"
End If

If fso.FileExists(edgePath) Then
  shell.Run """" & edgePath & """ --app=http://localhost:4173", 1, False
Else
  shell.Run "http://localhost:4173", 1, False
End If
