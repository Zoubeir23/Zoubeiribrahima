import type { CertificationRecord } from "@/data/certifications";
import type { LandingLanguage } from "@/lib/landing-content";

// The certification records are written in French (titles and dates). These helpers give the English display
// of the French ones; titles already in English (for example "Claude Code in Action") are left as they are.

const englishTitleByCertificationId: Readonly<Record<string, string>> = {
  "python-hackerrank-2026": "Python Certificate (basic)",
  "copilot-start-ms-2025": "Get started with GitHub Copilot",
  "copilot-code-ms-2025": "Develop code features with GitHub Copilot",
  "copilot-tests-ms-2025": "Develop unit tests with GitHub Copilot",
  "copilot-docs-ms-2025": "Generate documentation with GitHub Copilot",
  "teams-ms-2025": "Troubleshoot Microsoft Teams",
  "django-linkedin-2025": "Django essentials",
  "prog-foundations-linkedin-2025": "Programming foundations",
  "algorithms-linkedin-2025": "Programming foundations: Algorithms",
  "python-auto-linkedin-2025": "Python: Task automation",
  "prepare-dev-linkedin-2025": "Preparing for a developer career",
  "linkedin-profile-linkedin-2025": "Optimize your LinkedIn profile",
  "career-dev-linkedin-2025": "Prepare your career in software development",
  "java-fundamentals-udemy-2025": "Java Fundamentals for beginners",
  "java-python-udemy-2025": "Mastering Java and Python programming",
  "python-complete-udemy-2024": "Complete Python course",
};

const englishMonthByFrenchAbbreviation: Readonly<Record<string, string>> = {
  "janv.": "Jan.",
  "fevr.": "Feb.",
  mars: "Mar.",
  "avr.": "Apr.",
  mai: "May",
  juin: "Jun.",
  "juil.": "Jul.",
  aout: "Aug.",
  "sept.": "Sep.",
  "oct.": "Oct.",
  "nov.": "Nov.",
  "dec.": "Dec.",
};

export const getCertificationTitle = (certification: CertificationRecord, language: LandingLanguage): string =>
  language === "en" ? (englishTitleByCertificationId[certification.id] ?? certification.title) : certification.title;

export const getCertificationDate = (certification: CertificationRecord, language: LandingLanguage): string => {
  if (language === "fr") return certification.date;
  const [month, year] = certification.date.split(" ");
  const englishMonth = year ? englishMonthByFrenchAbbreviation[month] : undefined;
  return englishMonth ? `${englishMonth} ${year}` : certification.date;
};
