---
Task ID: 1
Agent: Main
Task: Fix invisible calendar dates, navbar collision, and push to GitHub

Work Log:
- Diagnosed calendar date invisibility: Devanagari digit characters (०१२३...) from `toNepaliDigit()` were not rendering because no Devanagari font is installed in the environment (only Inter, Noto Serif SC, Noto Sans SC, DejaVu, etc.)
- Fixed by replacing Devanagari digit conversion with regular ASCII digits. BS month names (Baisakh, Jestha, etc.) and "BS" suffix already clearly indicate Nepali calendar
- Fixed navbar/banner collision by adding `pt-16` to hero section to push urgency gold bar below the fixed navigation
- Verified other previous fixes still in place: experience "2+", WhatsApp 9779805352231, Nepali BS calendar
- Build succeeds with no errors, dev server returns 200
- Committed changes locally but CANNOT push to GitHub — no authentication available (no SSH key, no GitHub CLI, no PAT token)

Stage Summary:
- Calendar dates now visible with regular digits on Nepali BS calendar
- Navbar no longer collides with hero urgency bar
- Local git commit created: "Fix invisible calendar dates (replace Devanagari digits with regular), fix nav/banner collision"
- GitHub push requires user to set up authentication (SSH key or PAT)
- Remote already configured: https://github.com/shovaghimire/makeup-by-shova.git
