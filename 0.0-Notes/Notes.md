# Notes for the Class

## 1. How to Write Git Commits

A commit message explains what changes you made to your project.

1. **feat:** When you add a new feature to your project.

   Example:
   ```bash
   feat(login): added user login functionality
   ```

2. **fix:** When you fix a bug or an issue in your project.

   Example:
   ```bash
   fix(login): fixed login button not responding
   ```

3. **test:** When you add or update test cases in your project.

   Example:
   ```bash
   test(login): added login validation test cases
   ```

4. **docs:** When you add or update project documentation.

   Example:
   ```bash
   docs(readme): updated project instructions
   ```

5. **style:** When you make formatting changes that do not affect code functionality.

   Example:
   ```bash
   style(login): fixed indentation and spacing
   ```

6. **refactor:** When you improve or reorganize existing code without changing its functionality.

   Example:
   ```bash
   refactor(auth): separated authentication logic into middleware
   ```

7. **perf:** When you improve the performance or efficiency of your application.

   Example:
   ```bash
   perf(api): reduced unnecessary database queries
   ```

8. **build:** When you make changes to dependencies, build tools, or project configuration.

   Example:
   ```bash
   build(deps): added mongoose dependency
   ```

9. **ci:** When you make changes to automated testing or deployment workflows.

   Example:
   ```bash
   ci(github): added GitHub Actions workflow
   ```

10. **chore:** When you make general maintenance changes that do not directly add features or fix bugs.

    Example:
    ```bash
    chore(project): updated gitignore file
    ```

11. **revert:** When you undo a previous commit.

    Example:
    ```bash
    revert(login): reverted login validation changes
    ```

### Commit Message Format

```bash
type(scope): short description
```

- **type:** The category of change.
- **scope:** The part of the project affected (optional).
- **description:** A short explanation of what you changed.

**Remember:** Keep commit messages short, clear, and meaningful.

---

## 2. PowerShell Execution Policy

If PowerShell prevents you from running scripts, use the following commands:

```powershell
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
```

Or, to bypass the policy only for the current PowerShell session:

```powershell
Set-ExecutionPolicy -Scope Process Bypass
```

---

## 3. Generate a JWT Secret

Use the following command to generate a secure random JWT secret:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Copy the generated secret and store it in your `.env` file:

```env
JWT_SECRET=your_generated_secret
```

---

## 4. Create a React Project Using Vite

**Step 1:** Create a React project.

```bash
npm create vite@latest frontend -- --template react
```

**Step 2:** Navigate into the project folder.

```bash
cd frontend
```

**Step 3:** Install dependencies.

```bash
npm install
```

---

## 5. Install Tailwind CSS

Install Tailwind CSS and its Vite plugin:

```bash
npm install tailwindcss @tailwindcss/vite
```

---

## 6. Install React Router

React Router is used for navigation between different pages in a React application.

```bash
npm install react-router-dom
```
