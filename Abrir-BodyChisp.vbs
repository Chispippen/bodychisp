' BodyChisp — Lanzador Silencioso de Escritorio Windows
Option Explicit

Dim fso, shell, appDir, http, serverUp, edgePath, nodeExe, fnmNode, sysNode, attempt, targetUrl
Set fso = CreateObject("Scripting.FileSystemObject")
Set shell = CreateObject("WScript.Shell")
appDir = fso.GetParentFolderName(WScript.ScriptFullName)
targetUrl = "http://localhost:4173/?v=15"

Function IsServerReady()
  Dim req, ok
  ok = False
  On Error Resume Next
  Set req = CreateObject("MSXML2.ServerXMLHTTP.6.0")
  req.setTimeouts 350, 350, 350, 350
  req.Open "GET", "http://localhost:4173/api/info", False
  req.Send
  If Err.Number = 0 And req.Status = 200 Then
    ok = True
  End If
  On Error GoTo 0
  IsServerReady = ok
End Function

' Verificar si el servidor BodyChisp ya está activo en localhost:4173
serverUp = IsServerReady()

If Not serverUp Then
  fnmNode = shell.ExpandEnvironmentStrings("%APPDATA%\fnm\aliases\default\node.exe")
  sysNode = "C:\Program Files\nodejs\node.exe"
  If fso.FileExists(fnmNode) Then
    nodeExe = """" & fnmNode & """"
  ElseIf fso.FileExists(sysNode) Then
    nodeExe = """" & sysNode & """"
  Else
    nodeExe = "node"
  End If

  shell.CurrentDirectory = appDir
  shell.Run "cmd.exe /c " & nodeExe & " """ & appDir & "\server.mjs""", 0, False

  ' Esperar hasta que server.mjs esté escuchando antes de abrir Edge (evita caer en caché offline viejo)
  For attempt = 1 To 18
    WScript.Sleep 250
    If IsServerReady() Then
      serverUp = True
      Exit For
    End If
  Next
End If

' Abrir en modo ventana de aplicación nativa (Edge App Mode) o navegador predeterminado
edgePath = "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
If Not fso.FileExists(edgePath) Then
  edgePath = "C:\Program Files\Microsoft\Edge\Application\msedge.exe"
End If

If fso.FileExists(edgePath) Then
  shell.Run """" & edgePath & """ --app=" & targetUrl, 1, False
Else
  shell.Run targetUrl, 1, False
End If
