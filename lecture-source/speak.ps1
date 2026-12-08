param([Parameter(Mandatory)][string]$Manifest)

$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Speech
$speaker = [System.Speech.Synthesis.SpeechSynthesizer]::new()
try {
    $speaker.SelectVoice('Microsoft Heami Desktop')
    $speaker.Rate = -1
    $format = [System.Speech.AudioFormat.SpeechAudioFormatInfo]::new(
        22050, [System.Speech.AudioFormat.AudioBitsPerSample]::Sixteen,
        [System.Speech.AudioFormat.AudioChannel]::Mono
    )
    $jobs = Get-Content -LiteralPath $Manifest -Encoding utf8 -Raw | ConvertFrom-Json
    foreach ($job in $jobs) {
        $speaker.SetOutputToWaveFile($job.path, $format)
        $speaker.Speak($job.text)
        $speaker.SetOutputToNull()
    }
} finally {
    $speaker.Dispose()
}
