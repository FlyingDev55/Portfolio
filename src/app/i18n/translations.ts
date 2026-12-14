/**
 * Alle UI-Texte der Seite in Deutsch und Englisch.
 * Neue Texte immer in beiden Sprachen ergänzen: TypeScript meldet fehlende Schlüssel.
 */
const de = {
  'language.label': 'Sprache auswählen',

  'nav.label': 'Hauptnavigation',
  'nav.home': 'Zur Startseite',
  'nav.whyMe': 'Warum ich',
  'nav.skills': 'Skills',
  'nav.projects': 'Projekte',
  'nav.contact': 'Kontakt',
  'nav.openMenu': 'Menü öffnen',
  'nav.closeMenu': 'Menü schließen',

  'social.label': 'Social-Media-Links',
  'social.github': 'GitHub-Profil öffnen',
  'social.email': 'E-Mail schreiben',
  'social.linkedin': 'LinkedIn-Profil öffnen',

  'hero.subtitle': '.NET Fullstack Developer',
  'hero.scrollDown': 'Zum nächsten Abschnitt scrollen',

  'whyMe.title': 'Warum ich',
  'whyMe.locationPrefix': 'Ich wohne',
  'whyMe.locationSuffix': 'in Köln.',
  'whyMe.text':
    'Warum programmierst du mit Leidenschaft? Du kannst einige wichtige Eigenschaften nennen, zum Beispiel analytisches Denken, Kreativität, Ausdauer und Teamfähigkeit. Eine lösungsorientierte Denkweise ist immer von Vorteil.',
  'whyMe.cta': 'Lass uns reden',

  'skills.title': 'Meine Skills',
  'skills.gridLabel': 'Technische Fähigkeiten',
  'skills.learning': 'Das lerne ich gerade',
  'skills.learningText':
    'Ich möchte meine Fähigkeiten ständig verbessern, innovative Lösungen umsetzen und bei neuen Technologien auf dem Laufenden bleiben.',

  'projects.title': 'Meine Projekte',
  'projects.tabsLabel': 'Projekte',
  'projects.about': 'Über das Projekt',
  'projects.duration': 'Dauer',
  'projects.workProcess': 'So habe ich meinen Arbeitsprozess organisiert',
  'projects.groupWork': 'Meine Erfahrung in der Gruppenarbeit',
  'projects.technologies': 'Technologien',
  'projects.preview': 'Vorschau des Projekts',
  'projects.liveTest': 'Live-Test',
  'projects.github': 'GitHub',

  'feedback.title':
    'Du suchst einen Teamplayer? Das sagen meine Kolleginnen und Kollegen über mich',
  'feedback.project': 'Projekt',
  'feedback.linkedin': 'LinkedIn-Profil',
  'feedback.linkedinAria': 'LinkedIn-Profil öffnen von',

  'contact.title': 'Kontakt',
  'contact.scrollTop': 'Nach oben scrollen',
  'contact.description':
    'Ich suche gerade nach neuen Möglichkeiten als .NET Fullstack Developer. Melde dich gerne, wenn du an einer Zusammenarbeit interessiert bist oder mehr über meine Erfahrung und meine Projekte erfahren möchtest.',
  'contact.emailLabel': 'E-Mail',
  'contact.phoneLabel': 'Tel',
  'contact.name': 'Dein Name',
  'contact.email': 'Deine E-Mail',
  'contact.message': 'Deine Nachricht',
  'contact.nameRequired': 'Bitte gib deinen Namen ein.',
  'contact.nameMinLength': 'Der Name muss mindestens 2 Zeichen lang sein.',
  'contact.emailRequired': 'Bitte gib deine E-Mail-Adresse ein.',
  'contact.emailInvalid': 'Bitte gib eine gültige E-Mail-Adresse ein.',
  'contact.messageRequired': 'Bitte schreibe eine Nachricht.',
  'contact.messageMinLength': 'Die Nachricht muss mindestens 10 Zeichen lang sein.',
  'contact.privacyBefore': 'Ich habe die',
  'contact.privacyLink': 'Datenschutzerklärung',
  'contact.privacyAfter': 'gelesen und stimme der beschriebenen Verarbeitung meiner Daten zu.',
  'contact.privacyRequired': 'Bitte stimme der Datenschutzerklärung zu.',
  'contact.send': 'Senden',
  'contact.sending': 'Wird gesendet …',
  'contact.success': 'Danke für deine Nachricht! Ich melde mich so schnell wie möglich bei dir.',
  'contact.error':
    'Die Nachricht konnte leider nicht gesendet werden. Bitte versuche es später noch einmal oder schreib mir direkt eine E-Mail.',

  'footer.legalNotice': 'Impressum',
  'footer.privacy': 'Datenschutz',
  'footer.logoAlt': 'Logo Sahin Varol Developer',

  'legal.back': 'Zurück zur Startseite',

  'title.home': 'Sahin Varol | .NET Fullstack Developer',
  'title.legal': 'Impressum | Sahin Varol',
  'title.privacy': 'Datenschutz | Sahin Varol',
} as const;

export type TranslationKey = keyof typeof de;

const en: Record<TranslationKey, string> = {
  'language.label': 'Select language',

  'nav.label': 'Main navigation',
  'nav.home': 'Go to home page',
  'nav.whyMe': 'Why me',
  'nav.skills': 'Skills',
  'nav.projects': 'Projects',
  'nav.contact': 'Contact',
  'nav.openMenu': 'Open menu',
  'nav.closeMenu': 'Close menu',

  'social.label': 'Social media links',
  'social.github': 'Open GitHub profile',
  'social.email': 'Send an email',
  'social.linkedin': 'Open LinkedIn profile',

  'hero.subtitle': '.NET Fullstack Developer',
  'hero.scrollDown': 'Scroll to the next section',

  'whyMe.title': 'Why me',
  'whyMe.locationPrefix': 'I am',
  'whyMe.locationSuffix': 'located in Cologne.',
  'whyMe.text':
    'Why are you passionate about coding? You can include some key traits like analytical thinking, creativity, persistence and collaboration. A problem-solving mindset is always nice to have.',
  'whyMe.cta': "Let's talk",

  'skills.title': 'My Skills',
  'skills.gridLabel': 'Technical skills',
  'skills.learning': 'I am currently learning',
  'skills.learningText':
    'I am motivated to continually improve my skills, implement innovative solutions and stay up to date with new technologies.',

  'projects.title': 'My Projects',
  'projects.tabsLabel': 'Projects',
  'projects.about': 'About the project',
  'projects.duration': 'Duration',
  'projects.workProcess': 'How I have organised my work process',
  'projects.groupWork': 'My group work experience',
  'projects.technologies': 'Technologies',
  'projects.preview': 'project preview',
  'projects.liveTest': 'Live Test',
  'projects.github': 'GitHub',

  'feedback.title': "Need a team player? Here's what my colleagues say about me",
  'feedback.project': 'Project',
  'feedback.linkedin': 'LinkedIn Profile',
  'feedback.linkedinAria': 'Open LinkedIn profile of',

  'contact.title': 'Contact me',
  'contact.scrollTop': 'Scroll to top',
  'contact.description':
    'I am currently looking for new opportunities as a .NET Fullstack Developer. Feel free to get in touch if you are interested in working together or would like to learn more about my experience and projects.',
  'contact.emailLabel': 'E-mail',
  'contact.phoneLabel': 'Phone',
  'contact.name': 'Your name',
  'contact.email': 'Your email',
  'contact.message': 'Your message',
  'contact.nameRequired': 'Please enter your name.',
  'contact.nameMinLength': 'Your name must be at least 2 characters long.',
  'contact.emailRequired': 'Please enter your email address.',
  'contact.emailInvalid': 'Please enter a valid email address.',
  'contact.messageRequired': 'Please write a message.',
  'contact.messageMinLength': 'Your message must be at least 10 characters long.',
  'contact.privacyBefore': "I've read the",
  'contact.privacyLink': 'privacy policy',
  'contact.privacyAfter': 'and agree to the processing of my data as outlined.',
  'contact.privacyRequired': 'Please accept the privacy policy.',
  'contact.send': 'Send',
  'contact.sending': 'Sending …',
  'contact.success': 'Thank you for your message! I will get back to you as soon as possible.',
  'contact.error':
    'Unfortunately, your message could not be sent. Please try again later or email me directly.',

  'footer.legalNotice': 'Legal notice',
  'footer.privacy': 'Privacy policy',
  'footer.logoAlt': 'Sahin Varol Developer logo',

  'legal.back': 'Back to home page',

  'title.home': 'Sahin Varol | .NET Fullstack Developer',
  'title.legal': 'Legal notice | Sahin Varol',
  'title.privacy': 'Privacy policy | Sahin Varol',
};

export const TRANSLATIONS: Record<'de' | 'en', Record<TranslationKey, string>> = { de, en };
