# Maven Installation Guide for Windows

## Quick Installation Steps

### Method 1: Using Chocolatey (Easiest)

1. **Install Chocolatey** (if you don't have it):
   - Open PowerShell as Administrator
   - Run:
   ```powershell
   Set-ExecutionPolicy Bypass -Scope Process -Force; [System.Net.ServicePointManager]::SecurityProtocol = [System.Net.ServicePointManager]::SecurityProtocol -bor 3072; iex ((New-Object System.Net.WebClient).DownloadString('https://community.chocolatey.org/install.ps1'))
   ```

2. **Install Maven**:
   ```powershell
   choco install maven -y
   ```

3. **Verify**:
   ```powershell
   mvn -version
   ```

---

### Method 2: Manual Installation

1. **Download Maven**:
   - Go to: https://maven.apache.org/download.cgi
   - Download: `apache-maven-3.9.x-bin.zip` (Binary zip archive)

2. **Extract**:
   - Extract to: `C:\Program Files\Apache\maven`

3. **Set Environment Variables**:
   - Press `Win + X` → System → Advanced system settings → Environment Variables
   - Under **System variables**, click **New**:
     - Variable name: `MAVEN_HOME`
     - Variable value: `C:\Program Files\Apache\maven`
   - Find **Path** variable → Edit → New → Add:
     - `%MAVEN_HOME%\bin`

4. **Verify**:
   - Close and reopen PowerShell
   - Run: `mvn -version`

---

## After Installation

Once Maven is installed, run your backend:

```bash
cd d:\Downloads\studentReact\backend
mvn spring-boot:run
```

The backend will start on **http://localhost:8081** and your app will be fully functional!

---

## Quick Test

After Maven is installed:
1. Backend: `mvn spring-boot:run` (in backend folder)
2. Frontend: Already running at http://localhost:5173
3. Open teacher registration: `d:\Downloads\studentReact\register-teacher.html`
4. Create teacher account
5. Login and add marks!
