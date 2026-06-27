# Build Check

Runs `npm run build` and reports the result clearly.

## Steps

1. Run `npm run build` in the project root (`M:\Magnum`).

2. **If the build succeeds (exit code 0):**
   Report:
   ```
   ✅ Build passed
   - X modules transformed
   - Built in Xs
   - Output: dist/
   ```
   List the 5 largest output chunks by size so the user can spot bundle bloat.

3. **If the build fails (exit code non-zero):**
   Parse the error output and report each error in this format:
   ```
   ❌ Build failed — X errors

   ERROR 1
   File: src/path/to/file.tsx:lineNumber
   Code: TS2345 (or Vite plugin error code)
   Message: <exact error message>
   Fix hint: <a one-line suggestion for what to fix>

   ERROR 2
   ...
   ```
   Then attempt to fix errors that are unambiguous:
   - Unused import → delete the import line
   - Missing type annotation → infer from usage
   - Wrong prop type → check the component's interface and correct the call site
   
   After fixing, run `npm run build` again and report the new result.
   If errors persist after one fix attempt, list them and ask the user how to proceed.

4. **TypeScript-only check** (faster, no bundle):
   You can also run `npx tsc --noEmit` to check types without producing output files. Use this for quick type checks during development.
