# Export the editable CV (cv/Shimaa-Essam-CV.docx) to the PDF the website offers for download.
# Requires Microsoft Word on Windows. Close the DOCX in Word, then run from the repository root:
#   powershell -ExecutionPolicy Bypass -File scripts/export-cv.ps1
# Word tags the PDF and keeps real, selectable text and working links, so applicant tracking systems
# can read it. The first export after Word starts can take about 20 seconds.
# Keep this script linear: under automation, Word could hang on ExportAsFixedFormat and on a
# try/finally version of this script. Saving to a new temporary file avoids an overwrite prompt.
$root = Split-Path -Parent $PSScriptRoot
$source = "$root\cv\Shimaa-Essam-CV.docx"
$target = "$root\public\documents\Shimaa-Essam-CV.pdf"
$temp = "$env:TEMP\shimaa-cv-export.pdf"
Remove-Item $temp -ErrorAction SilentlyContinue

$word = New-Object -ComObject Word.Application
$word.Visible = $false
$word.DisplayAlerts = 0
$doc = $word.Documents.Open($source, $false, $true, $false) # no conversion prompt, read-only, not in recent files
$doc.SaveAs2($temp, 17) # 17 = PDF
$doc.Close($false)
$word.Quit()

if (-not (Test-Path $temp)) { Write-Error 'Word did not produce the PDF.'; exit 1 }
Move-Item $temp $target -Force
Write-Output "Exported $target"
