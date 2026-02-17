# PowerShell script to add subjects to the database
$baseUrl = "http://localhost:8081/api/subject"
$headers = @{
    "Content-Type" = "application/json"
}

$subjects = @(
    @{name="Mathematics"; code="MATH"},
    @{name="Hindi"; code="HINDI"},
    @{name="Physics"; code="PHY"},
    @{name="Chemistry"; code="CHEM"},
    @{name="Biology"; code="BIO"},
    @{name="English"; code="ENG"}
)

foreach ($subject in $subjects) {
    $body = $subject | ConvertTo-Json
    try {
        $response = Invoke-WebRequest -Uri $baseUrl -Method POST -Headers $headers -Body $body
        Write-Host "Added subject: $($subject.name) - Status: $($response.StatusCode)"
    } catch {
        Write-Host "Error adding $($subject.name): $_"
    }
}

Write-Host "`nAll subjects added! Refresh the teacher portal page to see them in the dropdown."
