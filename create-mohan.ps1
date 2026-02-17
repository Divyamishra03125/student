$body = @{
    username = "mohan"
    email = "mohan@school.com"
    password = "123456"
    confirmPassword = "123456"
    role = "TEACHER"
} | ConvertTo-Json

Write-Host "Creating teacher account for mohan..."
Write-Host ""

try {
    $response = Invoke-WebRequest -Uri "http://localhost:8081/api/auth/register" `
        -Method POST `
        -ContentType "application/json" `
        -Body $body `
        -UseBasicParsing
    
    Write-Host "✓ SUCCESS! Teacher account created!" -ForegroundColor Green
    Write-Host ""
    Write-Host "Login Credentials:" -ForegroundColor Cyan
    Write-Host "  Username: mohan"
    Write-Host "  Password: 123456"
    Write-Host ""
    Write-Host "Go to http://localhost:5173 and login at Teacher Portal!"
    
} catch {
    Write-Host "✗ Registration failed" -ForegroundColor Red
    Write-Host "Error: $($_.Exception.Message)" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Response details:" -ForegroundColor Yellow
    if ($_.Exception.Response) {
        $reader = New-Object System.IO.StreamReader($_.Exception.Response.GetResponseStream())
        $responseBody = $reader.ReadToEnd()
        Write-Host $responseBody
    }
    Write-Host ""
    Write-Host "TRY THESE DEFAULT ACCOUNTS INSTEAD:" -ForegroundColor Cyan
    Write-Host "  Username: admin"
    Write-Host "  Password: password"
}
