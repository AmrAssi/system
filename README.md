![SysAdmin Learning Lab — Windows infrastructure and guided learning](https://raw.githubusercontent.com/AmrAssi/AmrAssi/main/assets/headers/system.svg)
# SysAdmin Learning Lab

A Hebrew learning site for Windows and systems administration. The repository combines **22 study modules** with diagrams, troubleshooting exercises, interview practice, and quizzes.

[Open the course](https://amrassi.github.io/system/) · [Companion practice app](https://github.com/AmrAssi/sysadmin-prep) · [My infrastructure portfolio](https://github.com/AmrAssi/Amr-Assi-Portfolio)

![Actual course interface](https://raw.githubusercontent.com/AmrAssi/AmrAssi/main/assets/screenshots/system-desktop.png)

## Learning areas

| Area | Topics |
| --- | --- |
| Core Windows services | Windows Server, AD DS, DNS, DHCP, Group Policy, PowerShell, and file services. |
| Infrastructure | Networking, VMware, Hyper-V, backups, disaster recovery, PKI, and RDS. |
| Cloud & security | Microsoft 365, Entra ID, Windows security, FortiGate, and email authentication. |
| Practice | Linux fundamentals, troubleshooting scenarios, interview questions, and a 30-day study plan. |

The site supports Hebrew RTL, light/dark themes, expandable answers, flashcards, and locally stored progress. Course coverage represents study material, not a claim of production experience in every topic.

## Run locally

From the repository root, with Python 3 installed:

```bash
python -m http.server 8000 --bind 127.0.0.1
```

Open **http://localhost:8000/**. Use an HTTP server because the site loads Markdown modules with `fetch`. There is no application backend or database.

The page loads Marked, Mermaid, and fonts from external CDNs; those resources need network access.

## Structure

```text
index.html           Entry page and library imports
assets/app.js        Routing, Markdown rendering, and study interactions
assets/style.css     RTL layout and light/dark themes
assets/quiz-data.js  Initial quiz data
assets/quiz/         Additional module quizzes
course/              Study modules and reference material
```

## Update the material

Add or edit a Markdown file in `course/`, register it in the `MODULES` array in `assets/app.js`, and add its quiz data when available. Check that the lesson loads and that its diagrams and practice links work.

Progress is stored in browser `localStorage`. It does not synchronize across devices.

## Related work

[Home lab architecture](https://github.com/AmrAssi/Amr-Assi-Portfolio/tree/main/labs/enterprise-home-lab) · [PowerShell health reports](https://github.com/AmrAssi/Amr-Assi-Portfolio/tree/main/tools/server-health-report) · [Profile](https://github.com/AmrAssi)
