$body = @{
    username = "jitendra"
    email = "jitendra@school.com"
    password = "123456"
    confirmPassword = "123456"
    role = "TEACHER"
} | ConvertTo-Json

try {
    $response = Invoke-WebRequest -Uri "http://localhost:8081/api/auth/register" -Method POST -Headers @{"Content-Type"="application/json"} -Body $body
    Write-Host "SUCCESS! Teacher account created!"
    Write-Host "Username: jitendra"
    Write-Host "Password: 123456"
    Write-Host ""
    Write-Host "You can now login at http://localhost:5173"
} catch {
    Write-Host "Error: $_"
    Write-Host $_.Exception.Response
}
