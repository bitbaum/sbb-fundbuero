/**
 * UI text, in the four languages Switzerland actually has.
 *
 * German is the REFERENCE locale: `MessageKey` is derived from it, and the
 * other three are typed as `Record<MessageKey, string>`. A missing French
 * string is therefore a compile error, not a key rendered raw to a passenger
 * on a train. That is the whole reason this is TypeScript rather than JSON —
 * a JSON catalogue can go out of sync in silence, and the failure surfaces to
 * the person least able to do anything about it.
 *
 * `lib/labels.ts` was the SSOT for UI text but held one locale. It was a
 * single-language SSOT, not i18n.
 *
 * Rules:
 *   - no string in a component, ever
 *   - keys name the MEANING, not the text ("report.submit", not "report.send")
 *   - anything with a count takes a function, because plural rules differ per
 *     language and prose cannot express that
 */

export const LOCALES = ['de', 'fr', 'it', 'en'] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'de';

/** Endonyms — a language picker that says "German" to a French speaker is for us, not them. */
export const LOCALE_NAMES: Record<Locale, string> = {
  de: 'Deutsch',
  fr: 'Français',
  it: 'Italiano',
  en: 'English',
};

const de = {
  'voice.voice': 'Sprechen statt tippen',
  'voice.voiceStop': 'Aufnahme beenden',
  'voice.listening': 'Hört zu …',
  'voice.dismiss': 'Schliessen',
  'voice.retryTake': 'Nochmals versuchen',
  'voice.mic':
    'Kein Zugriff auf das Mikrofon. Bitte erlauben Sie es in den Browser-Einstellungen oder tippen Sie.',
  'voice.silence': 'Nichts gehört. Bitte nochmals sprechen oder tippen.',
  'voice.unavailable':
    'Diktieren ist in diesem Browser nicht verfügbar. Die Diktierfunktion Ihrer Tastatur funktioniert weiterhin.',

  'nav.back': 'Zurück',
  'nav.next': 'Weiter',

  'time.now': 'jetzt',
  'time.minutesShort': 'min',
  'time.hoursShort': 'Std.',

  'category.electronics': 'Elektronik',
  'category.bags': 'Taschen',
  'category.clothing': 'Kleidung',
  'category.documents': 'Dokumente',
  'category.keys': 'Schlüssel',
  'category.wallet': 'Portemonnaie',
  'category.glasses': 'Brille',
  'category.umbrella': 'Regenschirm',
  'category.other': 'Anderes',

  'area.seat': 'Sitzplatz',
  'area.table': 'Tisch',
  'area.overhead': 'Gepäckablage',
  'area.floor': 'Boden',
  'area.wc': 'WC-Bereich',
  'area.entrance': 'Einstieg',
  'area.unknown': 'Weiss nicht',

  'app.conceptNotice':
    'Unabhängiges Konzept, kein Dienst im Betrieb: Kein Bahnpersonal sieht eine Meldung, und niemand sucht.',
  'app.conceptNotOperator': 'Keine offizielle Seite von {operator}.',
  'app.conceptRealService': 'Wirklich etwas verloren? Zum Fundservice von {operator}',
  'app.conceptTitle': 'Konzept, kein Dienst',
  'app.skipToContent': 'Zum Inhalt springen',

  'nav.report': 'Melden',
  'nav.myReports': 'Meine Meldungen',
  'nav.staff': 'Personal',

  'report.title': 'Etwas verloren?',
  'report.lede': 'Melden Sie es jetzt — solange der Zug noch unterwegs ist.',
  'report.step.journey': 'Welche Fahrt?',
  'report.step.what': 'Was haben Sie verloren?',
  'report.step.where': 'Wo im Fahrzeug?',
  'report.step.contact': 'Ihre Kontaktangabe',
  'report.field.station': 'Haltestelle',
  'report.field.stationHint': 'Wo sind Sie eingestiegen oder ausgestiegen?',
  'report.field.time': 'Ungefähre Zeit',
  'report.field.category': 'Art des Gegenstands',
  'report.field.description': 'Beschreibung',
  'report.field.descriptionHint': 'Was macht ihn erkennbar?',
  'report.field.identifier': 'Seriennummer, IMEI oder Gravur',
  'report.field.identifierHint':
    'Das Wichtigste überhaupt — damit ist Ihr Gegenstand eindeutig identifizierbar.',
  'report.field.coach': 'Wagen',
  'report.field.seat': 'Sitzplatz',
  'report.field.email': 'E-Mail',
  'report.field.phone': 'Telefon',
  'report.submit': 'Probemeldung senden',
  'report.submitting': 'Wird gemeldet…',
  'report.success.title': 'Probemeldung gespeichert',
  'report.success.reference': 'Ihre Referenz',
  'report.success.keepReference':
    'Dies ist eine Demonstration: Kein Bahnpersonal hat die Meldung erhalten, niemand sucht nach dem Gegenstand, und niemand meldet sich bei Ihnen. Wer wirklich etwas verloren hat, wendet sich an das Fundbüro des Bahnunternehmens.',

  'trip.suggest.heading': 'Welche Fahrt war es?',
  'trip.suggest.none': 'Keine Fahrt gefunden. Bitte Zeit oder Haltestelle anpassen.',
  'trip.suggest.tooMany': 'Zu viele mögliche Fahrten — bitte die Zeit eingrenzen.',
  'trip.suggest.confirm': 'Diese Fahrt',

  'status.submitted': 'Eingegangen',
  'status.notified': 'Personal informiert',
  'status.searching': 'Wird gesucht',
  'status.found_onboard': 'Im Fahrzeug gefunden',
  'status.not_found_onboard': 'Im Fahrzeug nicht gefunden',
  'status.matched': 'Möglicher Treffer',
  'status.returned': 'Zurückgegeben',
  'status.closed': 'Abgeschlossen',
  'status.withdrawn': 'Zurückgezogen',
  'status.expired': 'Abgelaufen',

  'match.strength.identifier': 'Eindeutig identifiziert',
  'match.strength.strong': 'Starker Treffer',
  'match.strength.plausible': 'Möglicher Treffer',
  'match.strength.weak': 'Schwacher Treffer',
  'match.explain': 'Gefunden über Seriennummer bzw. Fahrt — nicht über die Beschreibung allein.',

  'staff.title': 'Meldungen',
  'staff.empty': 'Keine offenen Meldungen.',
  'staff.connected': 'Verbunden',
  'staff.disconnected': 'Keine Verbindung',
  'staff.reconnecting': 'Verbindung wird wiederhergestellt…',
  'staff.acknowledge': 'Übernehmen',
  'staff.found': 'Gefunden',
  'staff.notFound': 'Nicht gefunden',

  'error.generic': 'Etwas ist schiefgelaufen. Bitte nochmals versuchen.',
  'error.offline':
    'Keine Verbindung. Die Meldung wurde nicht bestätigt und wird nicht nachgesendet; bitte später nochmals ausfüllen.',
  'error.queued': 'Meldung nicht gesendet',
  'error.required': 'Dieses Feld wird benötigt.',
  'error.contactRequired': 'Bitte E-Mail oder Telefon angeben.',

  'privacy.retention':
    'Was Sie eingeben, wird in der Datenbank dieser Demonstration gespeichert und nach {days} Tagen automatisch gelöscht. Kein Bahnunternehmen erhält es. Zum Ausprobieren genügt eine erfundene Adresse.',

  // ── Website (public site, not the app) ─────────────────────────────────────
  'site.nav.home': 'Start',
  'site.nav.how': 'So funktioniert es',
  'site.nav.research': 'Forschung',
  'site.nav.app': 'Meldung ausprobieren',
  'site.skipToContent': 'Zum Inhalt springen',

  'site.hero.title': 'Liegengeblieben ist nicht verloren.',
  'site.hero.lead':
    'Wer etwas im Zug vergisst, hat keinen Weg, die Person zu erreichen, die es findet. Genau diese Lücke schliesst dieses Konzept — in einem Schritt, solange die Fahrt noch läuft.',
  'site.hero.cta': 'Meldung ausprobieren',
  'site.hero.ctaSecondary': 'Die Belege ansehen',

  'site.problem.title': 'Das Problem ist nicht das Zuordnen.',
  'site.problem.body':
    'Die Zuordnung funktioniert bereits: abgegebene Fundstücke werden laufend mit offenen Verlustmeldungen abgeglichen, auch Tage später. Die Lücke liegt davor — bei den Gegenständen, die nie abgegeben werden.',
  'site.problem.gapLabel': 'Meldungen gegenüber tatsächlich abgegebenen Fundstücken',

  'site.thesis.title': 'Ehrlichkeit ist nicht der Engpass. Der fehlende Kanal ist es.',
  'site.thesis.body':
    'Im grössten Feldversuch dazu wurden über 17 000 Portemonnaies ausgelegt. Je mehr Geld darin lag, desto häufiger meldeten sich die Finderinnen und Finder — das Gegenteil dessen, was Eigennutz erwarten liesse. Entscheidend ist ein Detail, das meist übersehen wird: In jedem Portemonnaie lag eine Visitenkarte mit einer E-Mail-Adresse. Gemessen wurde also, was Menschen tun, wenn ein Kanal zur Eigentümerin existiert. Eine Jacke auf einem Sitz hat keine Visitenkarte.',
  'site.thesis.source': 'Quelle',

  'site.steps.title': 'Ein Schritt, während der Zug noch fährt',
  'site.steps.1.title': 'Die Meldung hängt an der Fahrt',
  'site.steps.1.body':
    'Haltestelle und ungefähre Zeit genügen: Das Formular schlägt dazu Fahrten aus dem veröffentlichten Fahrplan vor. In dieser Demonstration ist der Fahrplan nur für einzelne Tage von Hand geladen (Stand 28.12.2026: zuletzt für den 12.09.2026); für andere Tage erscheint kein Vorschlag. Die Übernahme aus Ticket oder Check-in ist entworfen, nicht gebaut.',
  'site.steps.2.title': 'Melden ohne Konto',
  'site.steps.2.body':
    'Kategorie, kurze Beschreibung und eine Kontaktangabe genügen. Kein Konto; vier kurze Schritte auf einer Seite.',
  'site.steps.3.title': 'Die Meldung soll erreichen, wer in der Nähe ist',
  'site.steps.3.body':
    'Gebaut ist eine Personalansicht, auf der die Meldung sofort erscheint, damit das Zugpersonal suchen kann, bevor der Zug die Wendestelle erreicht. Kein Bahnunternehmen setzt sie ein: Heute sucht niemand. Die freiwillige Benachrichtigung von Mitreisenden ist entworfen, nicht gebaut.',

  'site.notify.title': 'Wer benachrichtigt wird — und wer nicht',
  'site.notify.crew': 'Zugpersonal auf dieser Fahrt',
  'site.notify.crewNote':
    'Nur im Konzept: Heute sieht kein Zugpersonal eine Meldung. Vorgesehen sind Referenz, Kategorie und Ort, nie Beschreibung, Kontaktdaten oder Kennzeichen.',
  'site.notify.passengers': 'Mitreisende, die es aktiviert haben',
  'site.notify.passengersNote': 'Nur freiwillig, nur für dieselbe Fahrt, jederzeit abschaltbar.',
  'site.notify.public': 'Öffentliche Liste der Fundstücke',
  'site.notify.publicNote':
    'Nein. Eine öffentliche Liste gefundener Gegenstände ist eine Einkaufsliste.',
  'site.notify.reward': 'Finderlohn',
  'site.notify.rewardNote':
    'Nein. Rechtlich ausgeschlossen — und Bezahlung verdrängt nachweislich genau das Motiv, das sie kaufen soll.',

  'site.research.title': 'Woran wir uns halten',
  'site.research.lead':
    'Jede Zahl auf dieser Seite trägt eine Quelle, oder sie ist als Annahme gekennzeichnet. Ein Test verlangt die Quellenangabe; ob die Quelle die Zahl noch trägt, prüft er nicht.',
  'site.research.published': 'Belegt',
  'site.research.measured': 'Hier gemessen',
  'site.research.assumption': 'Annahme — nicht gemessen',
  'site.research.limit': 'Was daraus nicht folgt',
  'site.research.sources': 'Quellen',
  'site.research.noNumber':
    'Die verbreitete Behauptung «innerhalb von 30 Minuten melden, dann über 70 % Rückgabequote» liess sich nirgends belegen. Sie steht darum nicht auf dieser Seite.',

  'site.footer.concept': 'Unabhängiges Konzept. Kein Dienst im Betrieb.',
  'site.footer.code': 'Quellcode',

  'site.status.title': 'Was läuft, und was entworfen ist',
  'site.status.lead':
    'Ein Konzept, das nicht sagt, welche Hälfte bereits existiert, ist eine Attrappe mit besserem Satz. Darum steht es an jedem Punkt. «Gebaut» heisst: läuft in dieser Demonstration, nicht bei einem Bahnunternehmen.',
  'site.status.built': 'Gebaut und lauffähig',
  'site.status.designed': 'Entworfen, nicht gebaut',

  // ── The evidence base (lib/research.ts) ────────────────────────────────────
  // Claims and their limits. `claim` is what may be said publicly; `limit` is
  // the reading it does NOT support, shown next to it rather than in a
  // footnote nobody reaches.
  'research.items-handed-in.claim':
    'Fundgegenstände, die dem Fundservice des Betreibers pro Jahr abgegeben werden',
  'research.reunited-share.claim':
    'Anteil der abgegebenen Fundstücke, die ihre Eigentümerin oder ihren Eigentümer wiederfinden',
  'research.reunited-share.limit':
    'Das ist der Anteil der Gegenstände, die den Dienst ERREICHEN. Über Gegenstände, die nie abgegeben werden, sagt er nichts.',
  'research.reports-vs-finds.claim':
    'Verlustmeldungen pro Jahr, gegenüber tatsächlich abgegebenen Fundstücken',
  'research.reports-vs-finds.limit':
    'Die beiden Zahlen werden unterschiedlich erhoben und lassen sich nicht sauber voneinander abziehen. Sie grenzen die Lücke ein, sie messen sie nicht.',
  'research.wallet-return-empty.claim':
    'Fremde, die sich bei der Eigentümerin eines Portemonnaies ohne Bargeld meldeten',
  'research.wallet-return-money.claim':
    'Fremde, die sich meldeten, wenn Bargeld im Portemonnaie lag',
  'research.wallet-return-money.limit':
    'Die Rückgabequote STEIGT mit dem Wert des Inhalts — das Gegenteil dessen, was Eigennutz erwarten liesse. Ehrlichkeit ist nicht die knappe Ressource.',
  'research.wallet-return-big-money.claim':
    'Fremde, die sich meldeten, wenn eine grosse Summe im Portemonnaie lag',
  'research.wallet-channel.claim':
    'In jedem Portemonnaie des Versuchs lag eine Visitenkarte mit der E-Mail-Adresse der Eigentümerin — gemessen wird also, was Menschen tun, wenn ein Kanal zur Eigentümerin existiert',
  'research.wallet-channel.limit':
    'Ein auf dem Sitz liegengebliebener Gegenstand trägt keine solche Karte. Das ist das für dieses Produkt entscheidende Detail der Studie — und dasjenige, das beim Zitieren am häufigsten wegfällt.',
  'research.wallet-mechanism.claim':
    'Die Autoren führen das Zurückgeben auf altruistische Anteilnahme und auf den Widerwillen zurück, sich selbst als Dieb zu sehen — beides wird stärker, je grösser der Verlust für die Eigentümerin ist',
  'research.no-rewards.claim':
    'Für prosoziales Verhalten zu bezahlen kann es verringern — Geld verdrängt das Motiv, das es kaufen soll',
  'research.no-rewards.limit':
    'Unabhängig davon darf ein Schweizer Transportunternehmen keinen Finderlohn beanspruchen (VPB Art. 77 Abs. 2, SR 745.11). Die rechtliche Schranke kommt zuerst; dies erklärt, warum ihre Aufhebung trotzdem ein Fehler wäre.',
  'research.journeys-loaded.claim':
    'Echte Fahrten und Halte für einen Betriebstag, aus dem veröffentlichten Fahrplan gewonnen',
  'research.journeys-loaded.limit':
    'Ein Betriebstag, nicht ein ganzes Jahr. Genug, um die Fahrtauswahl echt zu machen, nicht genug, um Nachfrage zu modellieren.',
  'research.time-window.claim':
    'Noch im Zug zu melden sollte die Chance erhöhen, dass ein Gegenstand wiedergefunden wird: Das Fahrzeug erreicht seine Endstation in 10 bis 30 Minuten, die Reinigung folgt 5 bis 15 Minuten später, und ein anderer Fahrgast kann den Gegenstand jederzeit mitnehmen',
  'research.time-window.limit':
    'Aus dem Mechanismus hergeleitet, NICHT gemessen. Keine veröffentlichte Zahl verbindet Meldezeit mit Rückgabequote; die viel wiederholte Behauptung «innerhalb von 30 Minuten melden» hat keine belegbare Quelle. Das Produkt misst die Meldezeit mit, damit sich das eines Tages beantworten lässt statt behaupten.',

  // ── Chrome: footer columns, legal basis, the app shell ─────────────────────
  'site.footer.product': 'Fundbüro',
  'site.footer.legal': 'Rechtliches',
  'site.footer.project': 'Dieses Projekt',
  'site.footer.legalBasis':
    'Gegenstände, die auf dem Gelände eines Transportunternehmens gefunden werden, sind dem Personal auszuhändigen (ZGB Art. 720 Abs. 3, SR 210). Das Unternehmen gilt als Finder, darf aber keinen Finderlohn beanspruchen und muss eine bekannte verlierende Person benachrichtigen (VPB Art. 77, SR 745.11).',
  'site.footer.retention':
    'Meldungen, Bilder und Kontaktdaten tragen eine Löschfrist als Datenbankspalte, mit geplanter Löschung.',
  'site.footer.language': 'Sprache',

  'site.app.title': 'Verlustmeldung ausprobieren',
  'site.app.lead':
    'Vier kurze Schritte, kein Konto: Fahrt, Gegenstand, Ort im Fahrzeug, Kontakt. Wenn Sie die Fahrt nicht mehr wissen, geht es auch ohne.',
  'site.app.asideTitle': 'Was danach passiert',
  'site.app.asideBody':
    'In dieser Demonstration: Die Meldung wird gespeichert und erscheint auf einer Personalansicht, die kein Bahnunternehmen einsetzt. Niemand sucht, niemand meldet sich bei Ihnen. Sie erhalten eine Referenznummer.',

  // ── Free-text report assistant ─────────────────────────────────────────────
  'assist.title': 'Lieber in eigenen Worten?',
  'assist.hint':
    'Beschreiben Sie, was passiert ist — die Angaben unten werden daraus vorausgefüllt. Sie können alles ändern. Ihr Text wird dafür an einen externen KI-Dienst gesendet.',
  'assist.placeholder':
    'Zum Beispiel: Ich habe heute Morgen um kurz vor acht meinen schwarzen Rucksack im IC 8 von Bern nach Zürich liegen lassen, im Wagen 5.',
  'assist.action': 'Formular ausfüllen',
  'assist.working': 'Wird gelesen …',
  'assist.filled': 'Vorausgefüllt — bitte prüfen Sie die Angaben, bevor Sie fortfahren.',
  'assist.nothing':
    'Daraus liess sich nichts Eindeutiges lesen. Bitte füllen Sie das Formular aus.',
  'assist.unavailable':
    'Die Textauswertung ist in diesem Build nicht konfiguriert. Das Formular funktioniert unverändert.',
  'assist.failed': 'Die Textauswertung ist fehlgeschlagen. Bitte füllen Sie das Formular aus.',

  // Why a suggested journey is ranked where it is. Composed client-side:
  // "<n> min" + one of these, then the source in brackets.
  'trip.offset.at': 'zur angegebenen Zeit',
  'trip.offset.before': 'vorher',
  'trip.offset.after': 'später',
  'trip.source.actual': 'Echtzeit',
  'trip.source.timetable': 'Fahrplan',
  'trip.suggest.unknown': 'Ich weiss nicht, welcher Zug es war',
} as const;

/**
 * Every key in the product. Derived from German, so adding a key there and
 * nowhere else fails the build in the other three catalogues.
 */
export type MessageKey = keyof typeof de;

const fr: Record<MessageKey, string> = {
  'voice.voice': 'Parler au lieu de taper',
  'voice.voiceStop': 'Arrêter l’enregistrement',
  'voice.listening': 'À l’écoute …',
  'voice.dismiss': 'Fermer',
  'voice.retryTake': 'Réessayer',
  'voice.mic': 'Pas d’accès au microphone. Autorisez-le dans les réglages du navigateur ou tapez.',
  'voice.silence': 'Rien entendu. Veuillez parler à nouveau ou taper.',
  'voice.unavailable':
    'La dictée n’est pas disponible dans ce navigateur. La dictée de votre clavier fonctionne toujours.',

  'nav.back': 'Retour',
  'nav.next': 'Continuer',

  'time.now': 'maintenant',
  'time.minutesShort': 'min',
  'time.hoursShort': 'h',

  'category.electronics': 'Électronique',
  'category.bags': 'Sacs',
  'category.clothing': 'Vêtements',
  'category.documents': 'Documents',
  'category.keys': 'Clés',
  'category.wallet': 'Portemonnaie',
  'category.glasses': 'Lunettes',
  'category.umbrella': 'Parapluie',
  'category.other': 'Autre',

  'area.seat': 'Place assise',
  'area.table': 'Tablette',
  'area.overhead': 'Porte-bagages',
  'area.floor': 'Sol',
  'area.wc': 'Toilettes',
  'area.entrance': 'Entrée',
  'area.unknown': 'Je ne sais pas',

  'app.conceptNotice':
    'Concept indépendant, pas un service en exploitation : aucun personnel ferroviaire ne voit les signalements et personne ne cherche.',
  'app.conceptNotOperator': 'Ce n’est pas un site officiel de {operator}.',
  'app.conceptRealService':
    'Vraiment perdu quelque chose ? Vers le service des objets trouvés de {operator}',
  'app.conceptTitle': 'concept, pas un service',
  'app.skipToContent': 'Aller au contenu',

  'nav.report': 'Signaler',
  'nav.myReports': 'Mes signalements',
  'nav.staff': 'Personnel',

  'report.title': 'Vous avez perdu quelque chose ?',
  'report.lede': 'Signalez-le maintenant — pendant que le train circule encore.',
  'report.step.journey': 'Quel trajet ?',
  'report.step.what': "Qu'avez-vous perdu ?",
  'report.step.where': 'Où dans le véhicule ?',
  'report.step.contact': 'Vos coordonnées',
  'report.field.station': 'Arrêt',
  'report.field.stationHint': 'Où êtes-vous monté ou descendu ?',
  'report.field.time': 'Heure approximative',
  'report.field.category': "Type d'objet",
  'report.field.description': 'Description',
  'report.field.descriptionHint': "Qu'est-ce qui le rend reconnaissable ?",
  'report.field.identifier': 'Numéro de série, IMEI ou gravure',
  'report.field.identifierHint':
    "Le plus important — c'est ce qui identifie votre objet de façon certaine.",
  'report.field.coach': 'Voiture',
  'report.field.seat': 'Place',
  'report.field.email': 'E-mail',
  'report.field.phone': 'Téléphone',
  'report.submit': 'Envoyer le signalement d’essai',
  'report.submitting': 'Envoi en cours…',
  'report.success.title': 'Signalement d’essai enregistré',
  'report.success.reference': 'Votre référence',
  'report.success.keepReference':
    'Ceci est une démonstration : aucun personnel ferroviaire n’a reçu le signalement, personne ne cherche l’objet et personne ne vous contactera. Si vous avez vraiment perdu quelque chose, adressez-vous au service des objets trouvés de l’entreprise ferroviaire.',

  'trip.suggest.heading': 'De quel trajet s’agissait-il ?',
  'trip.suggest.none': "Aucun trajet trouvé. Ajustez l'heure ou l'arrêt.",
  'trip.suggest.tooMany': "Trop de trajets possibles — précisez l'heure.",
  'trip.suggest.confirm': 'Ce trajet',

  'status.submitted': 'Reçu',
  'status.notified': 'Personnel informé',
  'status.searching': 'Recherche en cours',
  'status.found_onboard': 'Trouvé à bord',
  'status.not_found_onboard': 'Non trouvé à bord',
  'status.matched': 'Correspondance possible',
  'status.returned': 'Restitué',
  'status.closed': 'Clôturé',
  'status.withdrawn': 'Retiré',
  'status.expired': 'Expiré',

  'match.strength.identifier': 'Identifié de façon certaine',
  'match.strength.strong': 'Correspondance forte',
  'match.strength.plausible': 'Correspondance possible',
  'match.strength.weak': 'Correspondance faible',
  'match.explain': 'Trouvé via le numéro de série ou le trajet — pas via la description seule.',

  'staff.title': 'Signalements',
  'staff.empty': 'Aucun signalement ouvert.',
  'staff.connected': 'Connecté',
  'staff.disconnected': 'Hors ligne',
  'staff.reconnecting': 'Reconnexion…',
  'staff.acknowledge': 'Prendre en charge',
  'staff.found': 'Trouvé',
  'staff.notFound': 'Non trouvé',

  'error.generic': "Une erreur s'est produite. Veuillez réessayer.",
  'error.offline':
    'Hors ligne. Le signalement n’a pas été confirmé et ne sera pas renvoyé ; veuillez le refaire plus tard.',
  'error.queued': 'Signalement non envoyé',
  'error.required': 'Ce champ est requis.',
  'error.contactRequired': 'Indiquez un e-mail ou un téléphone.',

  'privacy.retention':
    'Ce que vous saisissez est enregistré dans la base de données de cette démonstration et supprimé automatiquement après {days} jours. Aucune entreprise ferroviaire ne le reçoit. Pour essayer, une adresse inventée suffit.',

  // ── Website (public site, not the app) ─────────────────────────────────────
  'site.nav.home': 'Accueil',
  'site.nav.how': 'Comment ça marche',
  'site.nav.research': 'Recherche',
  'site.nav.app': 'Essayer le signalement',
  'site.skipToContent': 'Aller au contenu',

  'site.hero.title': 'Oublié ne veut pas dire perdu.',
  'site.hero.lead':
    'Qui oublie quelque chose dans le train n’a aucun moyen de joindre la personne qui le trouve. C’est précisément cette lacune que comble ce concept — en une étape, pendant que le trajet dure encore.',
  'site.hero.cta': 'Essayer le signalement',
  'site.hero.ctaSecondary': 'Voir les preuves',

  'site.problem.title': 'Le problème n’est pas l’appariement.',
  'site.problem.body':
    'L’appariement fonctionne déjà : les objets remis sont comparés en continu aux déclarations de perte ouvertes, même plusieurs jours plus tard. La lacune se situe avant — dans les objets qui ne sont jamais remis.',
  'site.problem.gapLabel': 'Déclarations par rapport aux objets effectivement remis',

  'site.thesis.title': 'L’honnêteté n’est pas le facteur limitant. Le canal manquant l’est.',
  'site.thesis.body':
    'Dans la plus vaste expérience de terrain sur le sujet, plus de 17 000 portefeuilles ont été déposés. Plus il y avait d’argent à l’intérieur, plus les personnes qui les trouvaient contactaient le propriétaire — l’inverse de ce que prédit l’intérêt personnel. Un détail décisif passe souvent inaperçu : chaque portefeuille contenait une carte de visite avec une adresse e-mail. Ce qui est mesuré, c’est donc ce que font les gens lorsqu’un canal vers le propriétaire existe. Une veste sur un siège n’a pas de carte de visite.',
  'site.thesis.source': 'Source',

  'site.steps.title': 'Une étape, pendant que le train roule encore',
  'site.steps.1.title': 'Le signalement est lié au trajet',
  'site.steps.1.body':
    'L’arrêt et l’heure approximative suffisent : le formulaire propose alors des trajets tirés de l’horaire publié. Dans cette démonstration, l’horaire n’est chargé à la main que pour quelques jours (état au 28.12.2026 : le dernier est le 12.09.2026) ; pour les autres jours, aucune proposition n’apparaît. La reprise depuis le billet ou l’enregistrement est conçue, pas construite.',
  'site.steps.2.title': 'Signaler sans compte',
  'site.steps.2.body':
    'Une catégorie, une brève description et un contact suffisent. Pas de compte ; quatre étapes courtes sur une seule page.',
  'site.steps.3.title': 'Le signalement doit atteindre les personnes présentes',
  'site.steps.3.body':
    'Ce qui est construit : une vue du personnel où le signalement apparaît aussitôt, pour que le personnel de bord puisse chercher avant que le train n’atteigne son terminus. Aucune entreprise ferroviaire ne l’utilise : aujourd’hui, personne ne cherche. La notification volontaire des autres voyageurs est conçue, pas construite.',

  'site.notify.title': 'Qui est notifié — et qui ne l’est pas',
  'site.notify.crew': 'Personnel de bord sur ce trajet',
  'site.notify.crewNote':
    'Dans le concept seulement : aujourd’hui, aucun personnel de bord ne voit de signalement. Sont prévus la référence, la catégorie et le lieu, jamais la description, les coordonnées ou un identifiant.',
  'site.notify.passengers': 'Voyageurs qui l’ont activé',
  'site.notify.passengersNote':
    'Uniquement volontaire, uniquement pour le même trajet, désactivable à tout moment.',
  'site.notify.public': 'Liste publique des objets trouvés',
  'site.notify.publicNote': 'Non. Une liste publique d’objets trouvés est une liste de courses.',
  'site.notify.reward': 'Récompense au trouveur',
  'site.notify.rewardNote':
    'Non. Juridiquement exclu — et payer évince précisément le motif que l’on cherche à acheter.',

  'site.research.title': 'Ce à quoi nous nous tenons',
  'site.research.lead':
    'Chaque chiffre de cette page porte une source, ou il est signalé comme une hypothèse. Un test exige l’indication de la source ; il ne vérifie pas si la source contient encore le chiffre.',
  'site.research.published': 'Établi',
  'site.research.measured': 'Mesuré ici',
  'site.research.assumption': 'Hypothèse — non mesurée',
  'site.research.limit': 'Ce qui n’en découle pas',
  'site.research.sources': 'Sources',
  'site.research.noNumber':
    'L’affirmation répandue « signaler dans les 30 minutes, donc plus de 70 % de restitution » n’a pu être sourcée nulle part. Elle ne figure donc pas sur cette page.',

  'site.footer.concept': 'Concept indépendant. Pas un service en exploitation.',
  'site.footer.code': 'Code source',

  'site.status.title': 'Ce qui fonctionne, et ce qui est conçu',
  'site.status.lead':
    'Un concept qui ne dit pas quelle moitié existe déjà est un leurre mieux composé. C’est pourquoi c’est indiqué à chaque point. « Construit » veut dire : fonctionne dans cette démonstration, pas chez une entreprise ferroviaire.',
  'site.status.built': 'Construit et fonctionnel',
  'site.status.designed': 'Conçu, non construit',

  // ── The evidence base (lib/research.ts) ────────────────────────────────────
  'research.items-handed-in.claim':
    'Objets trouvés remis chaque année au service des objets trouvés de l’exploitant',
  'research.reunited-share.claim': 'Part des objets remis qui retrouvent leur propriétaire',
  'research.reunited-share.limit':
    'C’est la part des objets qui ATTEIGNENT le service. Elle ne dit rien des objets qui ne sont jamais remis.',
  'research.reports-vs-finds.claim':
    'Déclarations de perte par an, face aux objets effectivement remis',
  'research.reports-vs-finds.limit':
    'Les deux chiffres sont comptés différemment et ne se soustraient pas proprement. Ils encadrent la lacune, ils ne la mesurent pas.',
  'research.wallet-return-empty.claim':
    'Inconnus ayant contacté le propriétaire d’un portefeuille sans argent',
  'research.wallet-return-money.claim':
    'Inconnus ayant contacté le propriétaire lorsque le portefeuille contenait de l’argent',
  'research.wallet-return-money.limit':
    'Le taux de restitution AUGMENTE avec la valeur du contenu — l’inverse de ce que prédit l’intérêt personnel. L’honnêteté n’est pas la ressource rare.',
  'research.wallet-return-big-money.claim':
    'Inconnus ayant contacté le propriétaire lorsque le portefeuille contenait une grosse somme',
  'research.wallet-channel.claim':
    'Chaque portefeuille de l’expérience contenait une carte de visite avec l’adresse e-mail du propriétaire — ce qui est mesuré, c’est donc ce que font les gens lorsqu’un canal vers le propriétaire existe',
  'research.wallet-channel.limit':
    'Un objet oublié sur un siège ne porte aucune carte de ce genre. C’est le détail de l’étude le plus déterminant pour ce produit, et celui qui disparaît le plus souvent quand on la cite.',
  'research.wallet-mechanism.claim':
    'Les auteurs attribuent la restitution à une préoccupation altruiste et à l’aversion à se voir comme un voleur, deux ressorts qui se renforcent à mesure que la perte pour le propriétaire grandit',
  'research.no-rewards.claim':
    'Payer un comportement prosocial peut le réduire — l’argent évince le motif qu’il cherche à acheter',
  'research.no-rewards.limit':
    'Indépendamment de cela, une entreprise suisse de transport ne peut réclamer aucune récompense de trouveur (VPB art. 77 al. 2, RS 745.11). La barrière juridique vient en premier ; ceci explique pourquoi la lever resterait une erreur.',
  'research.journeys-loaded.claim':
    'Courses et arrêts réels pour une journée d’exploitation, extraits de l’horaire publié',
  'research.journeys-loaded.limit':
    'Une journée d’exploitation, pas une année entière. Assez pour rendre le choix du trajet réel, pas assez pour modéliser la demande.',
  'research.time-window.claim':
    'Signaler encore à bord devrait augmenter les chances de retrouver un objet : le véhicule atteint son terminus en 10 à 30 minutes, le nettoyage suit 5 à 15 minutes plus tard, et un autre voyageur peut emporter l’objet à tout moment',
  'research.time-window.limit':
    'Déduit du mécanisme, NON mesuré. Aucun chiffre publié ne relie le délai de signalement au taux de restitution ; l’affirmation très répétée « signaler dans les 30 minutes » n’a aucune source traçable. Le produit instrumente le délai de signalement afin qu’on puisse un jour y répondre plutôt que l’affirmer.',

  // ── Chrome ─────────────────────────────────────────────────────────────────
  'site.footer.product': 'Objets trouvés',
  'site.footer.legal': 'Informations juridiques',
  'site.footer.project': 'Ce projet',
  'site.footer.legalBasis':
    'Les objets trouvés sur le domaine d’une entreprise de transport doivent être remis au personnel (CC art. 720 al. 3, RS 210). L’entreprise est réputée trouveur, mais ne peut réclamer aucune récompense et doit aviser la personne qui a perdu l’objet si elle est connue (OTV art. 77, RS 745.11).',
  'site.footer.retention':
    'Les déclarations, images et coordonnées portent un délai de suppression sous forme de colonne de base de données, avec purge planifiée.',
  'site.footer.language': 'Langue',

  'site.app.title': 'Essayer le signalement de perte',
  'site.app.lead':
    'Quatre étapes courtes, sans compte : trajet, objet, emplacement dans le véhicule, contact. Si vous ne vous souvenez plus du trajet, cela fonctionne aussi sans.',
  'site.app.asideTitle': 'Ce qui se passe ensuite',
  'site.app.asideBody':
    'Dans cette démonstration : le signalement est enregistré et apparaît sur une vue du personnel qu’aucune entreprise ferroviaire n’utilise. Personne ne cherche, personne ne vous contacte. Vous recevez un numéro de référence.',

  // ── Free-text report assistant ─────────────────────────────────────────────
  'assist.title': 'Plutôt avec vos propres mots ?',
  'assist.hint':
    'Décrivez ce qui s’est passé — les champs ci-dessous seront préremplis à partir de votre texte. Vous pouvez tout modifier. Votre texte est envoyé pour cela à un service d’IA externe.',
  'assist.placeholder':
    'Par exemple : j’ai oublié mon sac à dos noir ce matin peu avant huit heures dans l’IC 8 de Berne à Zurich, voiture 5.',
  'assist.action': 'Préremplir le formulaire',
  'assist.working': 'Lecture en cours …',
  'assist.filled': 'Prérempli — veuillez vérifier les informations avant de continuer.',
  'assist.nothing': 'Rien d’univoque n’a pu en être tiré. Veuillez remplir le formulaire.',
  'assist.unavailable':
    'L’analyse de texte n’est pas configurée dans cette version. Le formulaire fonctionne normalement.',
  'assist.failed': 'L’analyse de texte a échoué. Veuillez remplir le formulaire.',

  'trip.offset.at': 'à l’heure indiquée',
  'trip.offset.before': 'avant',
  'trip.offset.after': 'après',
  'trip.source.actual': 'temps réel',
  'trip.source.timetable': 'horaire',
  'trip.suggest.unknown': 'Je ne sais pas de quel train il s’agissait',
};

const it: Record<MessageKey, string> = {
  'voice.voice': 'Parlare invece di digitare',
  'voice.voiceStop': 'Interrompi registrazione',
  'voice.listening': 'In ascolto …',
  'voice.dismiss': 'Chiudi',
  'voice.retryTake': 'Riprova',
  'voice.mic': 'Nessun accesso al microfono. Lo consenta nelle impostazioni del browser o digiti.',
  'voice.silence': 'Non si è sentito nulla. Parli di nuovo o digiti.',
  'voice.unavailable':
    'La dettatura non è disponibile in questo browser. La dettatura della tastiera funziona comunque.',

  'nav.back': 'Indietro',
  'nav.next': 'Avanti',

  'time.now': 'adesso',
  'time.minutesShort': 'min',
  'time.hoursShort': 'h',

  'category.electronics': 'Elettronica',
  'category.bags': 'Borse',
  'category.clothing': 'Abbigliamento',
  'category.documents': 'Documenti',
  'category.keys': 'Chiavi',
  'category.wallet': 'Portafoglio',
  'category.glasses': 'Occhiali',
  'category.umbrella': 'Ombrello',
  'category.other': 'Altro',

  'area.seat': 'Posto a sedere',
  'area.table': 'Tavolino',
  'area.overhead': 'Portabagagli',
  'area.floor': 'Pavimento',
  'area.wc': 'Zona WC',
  'area.entrance': 'Entrata',
  'area.unknown': 'Non so',

  'app.conceptNotice':
    'Concetto indipendente, non un servizio in esercizio: nessun personale ferroviario vede le segnalazioni e nessuno cerca.',
  'app.conceptNotOperator': 'Non è un sito ufficiale di {operator}.',
  'app.conceptRealService': 'Ha davvero perso qualcosa? Al servizio oggetti smarriti di {operator}',
  'app.conceptTitle': 'concetto, non un servizio',
  'app.skipToContent': 'Vai al contenuto',

  'nav.report': 'Segnala',
  'nav.myReports': 'Le mie segnalazioni',
  'nav.staff': 'Personale',

  'report.title': 'Ha perso qualcosa?',
  'report.lede': 'Lo segnali ora — mentre il treno è ancora in viaggio.',
  'report.step.journey': 'Quale corsa?',
  'report.step.what': 'Che cosa ha perso?',
  'report.step.where': 'Dove nel veicolo?',
  'report.step.contact': 'I suoi dati di contatto',
  'report.field.station': 'Fermata',
  'report.field.stationHint': 'Dove è salito o sceso?',
  'report.field.time': 'Ora approssimativa',
  'report.field.category': 'Tipo di oggetto',
  'report.field.description': 'Descrizione',
  'report.field.descriptionHint': 'Che cosa lo rende riconoscibile?',
  'report.field.identifier': 'Numero di serie, IMEI o incisione',
  'report.field.identifierHint':
    'La cosa più importante — è ciò che identifica il suo oggetto con certezza.',
  'report.field.coach': 'Carrozza',
  'report.field.seat': 'Posto',
  'report.field.email': 'E-mail',
  'report.field.phone': 'Telefono',
  'report.submit': 'Invia la segnalazione di prova',
  'report.submitting': 'Invio in corso…',
  'report.success.title': 'Segnalazione di prova salvata',
  'report.success.reference': 'Il suo riferimento',
  'report.success.keepReference':
    'Questa è una dimostrazione: nessun personale ferroviario ha ricevuto la segnalazione, nessuno cerca l’oggetto e nessuno la contatterà. Se ha davvero perso qualcosa, si rivolga al servizio oggetti smarriti dell’impresa ferroviaria.',

  'trip.suggest.heading': 'Di quale corsa si trattava?',
  'trip.suggest.none': 'Nessuna corsa trovata. Modifichi ora o fermata.',
  'trip.suggest.tooMany': "Troppe corse possibili — precisi l'ora.",
  'trip.suggest.confirm': 'Questa corsa',

  'status.submitted': 'Ricevuta',
  'status.notified': 'Personale informato',
  'status.searching': 'Ricerca in corso',
  'status.found_onboard': 'Trovato a bordo',
  'status.not_found_onboard': 'Non trovato a bordo',
  'status.matched': 'Possibile corrispondenza',
  'status.returned': 'Restituito',
  'status.closed': 'Chiuso',
  'status.withdrawn': 'Ritirata',
  'status.expired': 'Scaduta',

  'match.strength.identifier': 'Identificato con certezza',
  'match.strength.strong': 'Corrispondenza forte',
  'match.strength.plausible': 'Possibile corrispondenza',
  'match.strength.weak': 'Corrispondenza debole',
  'match.explain': 'Trovato tramite numero di serie o corsa — non solo tramite la descrizione.',

  'staff.title': 'Segnalazioni',
  'staff.empty': 'Nessuna segnalazione aperta.',
  'staff.connected': 'Connesso',
  'staff.disconnected': 'Non connesso',
  'staff.reconnecting': 'Riconnessione…',
  'staff.acknowledge': 'Prendi in carico',
  'staff.found': 'Trovato',
  'staff.notFound': 'Non trovato',

  'error.generic': 'Si è verificato un errore. Riprovi.',
  'error.offline':
    'Non connesso. La segnalazione non è stata confermata e non sarà reinviata; la compili di nuovo più tardi.',
  'error.queued': 'Segnalazione non inviata',
  'error.required': 'Questo campo è obbligatorio.',
  'error.contactRequired': 'Indichi e-mail o telefono.',

  'privacy.retention':
    'Ciò che inserisce viene salvato nella banca dati di questa dimostrazione e cancellato automaticamente dopo {days} giorni. Nessuna impresa ferroviaria lo riceve. Per provare basta un indirizzo inventato.',

  // ── Website (public site, not the app) ─────────────────────────────────────
  'site.nav.home': 'Inizio',
  'site.nav.how': 'Come funziona',
  'site.nav.research': 'Ricerca',
  'site.nav.app': 'Provare la segnalazione',
  'site.skipToContent': 'Vai al contenuto',

  'site.hero.title': 'Dimenticato non significa perduto.',
  'site.hero.lead':
    'Chi dimentica qualcosa in treno non ha modo di raggiungere la persona che lo trova. È proprio questa lacuna che questo concetto colma — in un solo passaggio, mentre il viaggio è ancora in corso.',
  'site.hero.cta': 'Provare la segnalazione',
  'site.hero.ctaSecondary': 'Guarda le evidenze',

  'site.problem.title': 'Il problema non è l’abbinamento.',
  'site.problem.body':
    'L’abbinamento funziona già: gli oggetti consegnati vengono confrontati di continuo con le segnalazioni aperte, anche giorni dopo. La lacuna sta prima — negli oggetti che non vengono mai consegnati.',
  'site.problem.gapLabel': 'Segnalazioni rispetto agli oggetti effettivamente consegnati',

  'site.thesis.title': 'L’onestà non è il vincolo. Lo è il canale mancante.',
  'site.thesis.body':
    'Nel più ampio esperimento sul campo sono stati depositati oltre 17 000 portafogli. Più denaro contenevano, più spesso chi li trovava contattava il proprietario — l’opposto di quanto prevedrebbe l’interesse personale. Un dettaglio decisivo sfugge quasi sempre: ogni portafoglio conteneva un biglietto da visita con un indirizzo e-mail. Ciò che si misura è quindi che cosa fanno le persone quando esiste un canale verso il proprietario. Una giacca su un sedile non ha un biglietto da visita.',
  'site.thesis.source': 'Fonte',

  'site.steps.title': 'Un passaggio, mentre il treno è ancora in viaggio',
  'site.steps.1.title': 'La segnalazione è legata al viaggio',
  'site.steps.1.body':
    'Bastano la fermata e l’ora approssimativa: il modulo propone allora i viaggi dell’orario pubblicato. In questa dimostrazione l’orario è caricato a mano solo per singoli giorni (stato al 28.12.2026: l’ultimo è il 12.09.2026); per gli altri giorni non compare alcuna proposta. La ripresa da biglietto o check-in è progettata, non costruita.',
  'site.steps.2.title': 'Segnalare senza account',
  'site.steps.2.body':
    'Bastano una categoria, una breve descrizione e un contatto. Nessun account; quattro brevi passaggi su una sola pagina.',
  'site.steps.3.title': 'La segnalazione deve raggiungere chi è nelle vicinanze',
  'site.steps.3.body':
    'È costruita una vista del personale in cui la segnalazione compare subito, perché il personale di bordo possa cercare prima che il treno raggiunga il capolinea. Nessuna impresa ferroviaria la utilizza: oggi nessuno cerca. L’avviso volontario agli altri viaggiatori è progettato, non costruito.',

  'site.notify.title': 'Chi viene avvisato — e chi no',
  'site.notify.crew': 'Personale di bordo su questo viaggio',
  'site.notify.crewNote':
    'Solo nel concetto: oggi nessun personale di bordo vede una segnalazione. Sono previsti riferimento, categoria e luogo, mai la descrizione, i contatti o un identificativo.',
  'site.notify.passengers': 'Viaggiatori che lo hanno attivato',
  'site.notify.passengersNote':
    'Solo volontario, solo per lo stesso viaggio, disattivabile in qualsiasi momento.',
  'site.notify.public': 'Elenco pubblico degli oggetti trovati',
  'site.notify.publicNote': 'No. Un elenco pubblico di oggetti trovati è una lista della spesa.',
  'site.notify.reward': 'Ricompensa per chi trova',
  'site.notify.rewardNote':
    'No. Giuridicamente escluso — e pagare spiazza proprio il motivo che si vorrebbe comprare.',

  'site.research.title': 'A che cosa ci atteniamo',
  'site.research.lead':
    'Ogni cifra su questa pagina riporta una fonte, oppure è contrassegnata come ipotesi. Un test esige l’indicazione della fonte; non verifica se la fonte riporti ancora la cifra.',
  'site.research.published': 'Documentato',
  'site.research.measured': 'Misurato qui',
  'site.research.assumption': 'Ipotesi — non misurata',
  'site.research.limit': 'Che cosa non ne consegue',
  'site.research.sources': 'Fonti',
  'site.research.noNumber':
    'L’affermazione diffusa «segnalare entro 30 minuti, quindi oltre il 70 % di restituzione» non è stata documentabile da nessuna parte. Per questo non compare su questa pagina.',

  'site.footer.concept': 'Concetto indipendente. Non è un servizio in esercizio.',
  'site.footer.code': 'Codice sorgente',

  'site.status.title': 'Che cosa funziona e che cosa è progettato',
  'site.status.lead':
    'Un concetto che non dice quale metà esiste già è un’imitazione con una composizione migliore. Per questo è indicato a ogni punto. «Costruito» significa: funziona in questa dimostrazione, non presso un’impresa ferroviaria.',
  'site.status.built': 'Costruito e funzionante',
  'site.status.designed': 'Progettato, non costruito',

  // ── The evidence base (lib/research.ts) ────────────────────────────────────
  'research.items-handed-in.claim':
    'Oggetti trovati consegnati ogni anno al servizio oggetti smarriti del gestore',
  'research.reunited-share.claim': 'Quota degli oggetti consegnati che ritrovano il proprietario',
  'research.reunited-share.limit':
    'È la quota degli oggetti che RAGGIUNGONO il servizio. Non dice nulla sugli oggetti che non vengono mai consegnati.',
  'research.reports-vs-finds.claim':
    'Segnalazioni di smarrimento all’anno, a fronte degli oggetti effettivamente consegnati',
  'research.reports-vs-finds.limit':
    'Le due cifre sono rilevate in modo diverso e non si sottraggono in modo pulito. Delimitano la lacuna, non la misurano.',
  'research.wallet-return-empty.claim':
    'Sconosciuti che hanno contattato il proprietario di un portafoglio senza denaro',
  'research.wallet-return-money.claim':
    'Sconosciuti che hanno contattato il proprietario quando il portafoglio conteneva denaro',
  'research.wallet-return-money.limit':
    'Il tasso di restituzione AUMENTA con il valore del contenuto — l’opposto di quanto prevedrebbe l’interesse personale. L’onestà non è la risorsa scarsa.',
  'research.wallet-return-big-money.claim':
    'Sconosciuti che hanno contattato il proprietario quando il portafoglio conteneva una somma elevata',
  'research.wallet-channel.claim':
    'Ogni portafoglio dell’esperimento conteneva un biglietto da visita con l’indirizzo e-mail del proprietario — ciò che si misura è quindi che cosa fanno le persone quando esiste un canale verso il proprietario',
  'research.wallet-channel.limit':
    'Un oggetto lasciato su un sedile non porta alcun biglietto del genere. È il dettaglio dello studio più determinante per questo prodotto, e quello che più spesso viene omesso quando lo si cita.',
  'research.wallet-mechanism.claim':
    'Gli autori attribuiscono la restituzione alla preoccupazione altruistica e all’avversione a vedersi come ladri, due spinte che si rafforzano quanto più grande è la perdita per il proprietario',
  'research.no-rewards.claim':
    'Pagare un comportamento prosociale può ridurlo — il denaro spiazza il motivo che vorrebbe comprare',
  'research.no-rewards.limit':
    'Indipendentemente da ciò, un’impresa di trasporto svizzera non può pretendere alcuna ricompensa per il ritrovamento (VPB art. 77 cpv. 2, RS 745.11). La barriera giuridica viene prima; questo spiega perché rimuoverla resterebbe un errore.',
  'research.journeys-loaded.claim':
    'Corse e fermate reali per un giorno d’esercizio, ricavate dall’orario pubblicato',
  'research.journeys-loaded.limit':
    'Un giorno d’esercizio, non un anno intero. Abbastanza per rendere reale la scelta della corsa, non abbastanza per modellare la domanda.',
  'research.time-window.claim':
    'Segnalare ancora a bordo dovrebbe aumentare la probabilità che un oggetto venga ritrovato: il veicolo raggiunge il capolinea in 10-30 minuti, la pulizia segue dopo 5-15 minuti e un altro viaggiatore può portare via l’oggetto in qualsiasi momento',
  'research.time-window.limit':
    'Dedotto dal meccanismo, NON misurato. Nessuna cifra pubblicata collega il tempo di segnalazione al tasso di restituzione; l’affermazione molto ripetuta «segnalare entro 30 minuti» non ha una fonte tracciabile. Il prodotto misura il tempo di segnalazione affinché un giorno si possa rispondere invece di affermare.',

  // ── Chrome ─────────────────────────────────────────────────────────────────
  'site.footer.product': 'Oggetti smarriti',
  'site.footer.legal': 'Informazioni legali',
  'site.footer.project': 'Questo progetto',
  'site.footer.legalBasis':
    'Gli oggetti trovati sull’area di un’impresa di trasporto devono essere consegnati al personale (CC art. 720 cpv. 3, RS 210). L’impresa è considerata ritrovatrice, ma non può pretendere alcuna ricompensa e deve avvisare la persona che ha perso l’oggetto, se nota (OTV art. 77, RS 745.11).',
  'site.footer.retention':
    'Segnalazioni, immagini e dati di contatto portano un termine di cancellazione come colonna del database, con eliminazione pianificata.',
  'site.footer.language': 'Lingua',

  'site.app.title': 'Provare la segnalazione di smarrimento',
  'site.app.lead':
    'Quattro brevi passaggi, senza account: corsa, oggetto, posto nel veicolo, contatto. Se non ricorda più la corsa, si può proseguire anche senza.',
  'site.app.asideTitle': 'Che cosa succede dopo',
  'site.app.asideBody':
    'In questa dimostrazione: la segnalazione viene salvata e compare su una vista del personale che nessuna impresa ferroviaria utilizza. Nessuno cerca, nessuno la contatta. Riceve un numero di riferimento.',

  // ── Free-text report assistant ─────────────────────────────────────────────
  'assist.title': 'Preferisce con parole sue?',
  'assist.hint':
    'Descriva che cosa è successo — i campi qui sotto verranno precompilati dal suo testo. Può modificare tutto. Per farlo, il suo testo viene inviato a un servizio di IA esterno.',
  'assist.placeholder':
    'Per esempio: stamattina poco prima delle otto ho dimenticato il mio zaino nero sull’IC 8 da Berna a Zurigo, carrozza 5.',
  'assist.action': 'Precompila il modulo',
  'assist.working': 'Lettura in corso …',
  'assist.filled': 'Precompilato — verifichi i dati prima di continuare.',
  'assist.nothing': 'Non è stato possibile ricavarne nulla di univoco. Compili il modulo.',
  'assist.unavailable':
    'L’analisi del testo non è configurata in questa versione. Il modulo funziona normalmente.',
  'assist.failed': 'L’analisi del testo non è riuscita. Compili il modulo.',

  'trip.offset.at': 'all’ora indicata',
  'trip.offset.before': 'prima',
  'trip.offset.after': 'dopo',
  'trip.source.actual': 'tempo reale',
  'trip.source.timetable': 'orario',
  'trip.suggest.unknown': 'Non so quale treno fosse',
};

const en: Record<MessageKey, string> = {
  'voice.voice': 'Speak instead of typing',
  'voice.voiceStop': 'Stop recording',
  'voice.listening': 'Listening …',
  'voice.dismiss': 'Dismiss',
  'voice.retryTake': 'Try again',
  'voice.mic': 'No access to the microphone. Allow it in your browser settings, or type instead.',
  'voice.silence': 'Nothing heard. Please speak again, or type.',
  'voice.unavailable':
    'Dictation is not available in this browser. Your keyboard’s dictation still works.',

  'nav.back': 'Back',
  'nav.next': 'Continue',

  'time.now': 'just now',
  'time.minutesShort': 'min',
  'time.hoursShort': 'h',

  'category.electronics': 'Electronics',
  'category.bags': 'Bags',
  'category.clothing': 'Clothing',
  'category.documents': 'Documents',
  'category.keys': 'Keys',
  'category.wallet': 'Wallet',
  'category.glasses': 'Glasses',
  'category.umbrella': 'Umbrella',
  'category.other': 'Other',

  'area.seat': 'Seat',
  'area.table': 'Table',
  'area.overhead': 'Overhead rack',
  'area.floor': 'Floor',
  'area.wc': 'Toilet area',
  'area.entrance': 'Entrance',
  'area.unknown': "Don't know",

  'app.conceptNotice':
    'Independent concept, not a service in operation: no railway staff see a report, and nobody searches.',
  'app.conceptNotOperator': 'Not an official site of {operator}.',
  'app.conceptRealService': 'Really lost something? Go to the lost property service of {operator}',
  'app.conceptTitle': 'concept, not a service',
  'app.skipToContent': 'Skip to content',

  'nav.report': 'Report',
  'nav.myReports': 'My reports',
  'nav.staff': 'Staff',

  'report.title': 'Lost something?',
  'report.lede': 'Report it now — while the train is still running.',
  'report.step.journey': 'Which journey?',
  'report.step.what': 'What did you lose?',
  'report.step.where': 'Where in the vehicle?',
  'report.step.contact': 'Your contact details',
  'report.field.station': 'Stop',
  'report.field.stationHint': 'Where did you get on or off?',
  'report.field.time': 'Approximate time',
  'report.field.category': 'Type of item',
  'report.field.description': 'Description',
  'report.field.descriptionHint': 'What makes it recognisable?',
  'report.field.identifier': 'Serial number, IMEI or engraving',
  'report.field.identifierHint':
    'The single most useful thing — it identifies your item beyond doubt.',
  'report.field.coach': 'Coach',
  'report.field.seat': 'Seat',
  'report.field.email': 'Email',
  'report.field.phone': 'Phone',
  'report.submit': 'Send the test report',
  'report.submitting': 'Sending…',
  'report.success.title': 'Test report saved',
  'report.success.reference': 'Your reference',
  'report.success.keepReference':
    'This is a demonstration: no railway staff received the report, nobody is searching for the item, and nobody will contact you. If you really lost something, go to the railway’s own lost property service.',

  'trip.suggest.heading': 'Which journey was it?',
  'trip.suggest.none': 'No journey found. Adjust the time or the stop.',
  'trip.suggest.tooMany': 'Too many possible journeys — narrow the time.',
  'trip.suggest.confirm': 'This journey',

  'status.submitted': 'Received',
  'status.notified': 'Crew notified',
  'status.searching': 'Being searched for',
  'status.found_onboard': 'Found on board',
  'status.not_found_onboard': 'Not found on board',
  'status.matched': 'Possible match',
  'status.returned': 'Returned',
  'status.closed': 'Closed',
  'status.withdrawn': 'Withdrawn',
  'status.expired': 'Expired',

  'match.strength.identifier': 'Identified beyond doubt',
  'match.strength.strong': 'Strong match',
  'match.strength.plausible': 'Possible match',
  'match.strength.weak': 'Weak match',
  'match.explain': 'Found via a serial number or the journey — not by description alone.',

  'staff.title': 'Reports',
  'staff.empty': 'No open reports.',
  'staff.connected': 'Connected',
  'staff.disconnected': 'Offline',
  'staff.reconnecting': 'Reconnecting…',
  'staff.acknowledge': 'Take it on',
  'staff.found': 'Found',
  'staff.notFound': 'Not found',

  'error.generic': 'Something went wrong. Please try again.',
  'error.offline':
    'Offline. The report was not confirmed and will not be re-sent; please fill it in again later.',
  'error.queued': 'Report not sent',
  'error.required': 'This field is required.',
  'error.contactRequired': 'Give an email or a phone number.',

  'privacy.retention':
    'What you enter is stored in this demonstration’s database and deleted automatically after {days} days. No railway company receives it. To try it out, an invented address is enough.',

  // ── Website (public site, not the app) ─────────────────────────────────────
  'site.nav.home': 'Home',
  'site.nav.how': 'How it works',
  'site.nav.research': 'Research',
  'site.nav.app': 'Try the report form',
  'site.skipToContent': 'Skip to content',

  'site.hero.title': 'Left behind is not lost.',
  'site.hero.lead':
    'Someone who forgets something on a train has no way to reach the person who finds it. That is the gap this concept closes — in one step, while the journey is still running.',
  'site.hero.cta': 'Try the report form',
  'site.hero.ctaSecondary': 'See the evidence',

  'site.problem.title': 'The problem is not matching.',
  'site.problem.body':
    'Matching already works: handed-in items are compared continuously against open loss reports, days later included. The gap sits earlier — in the items that are never handed in at all.',
  'site.problem.gapLabel': 'Reports filed, against items actually handed in',

  'site.thesis.title': 'Honesty is not the constraint. The missing channel is.',
  'site.thesis.body':
    'In the largest field experiment on this, over 17,000 wallets were turned in. The more money inside, the more often finders contacted the owner — the opposite of what self-interest predicts. One decisive detail is usually missed: every wallet held a business card with an email address. What was measured is what people do when a channel to the owner exists. A jacket on a seat has no business card.',
  'site.thesis.source': 'Source',

  'site.steps.title': 'One step, while the train is still moving',
  'site.steps.1.title': 'The report is tied to the journey',
  'site.steps.1.body':
    'A stop and a rough time are enough: the form then proposes journeys from the published timetable. In this demonstration the timetable is loaded by hand for single days only (as of 28 December 2026: the last is 12 September 2026); for other days no proposal appears. Taking the journey from a ticket or a check-in is designed, not built.',
  'site.steps.2.title': 'Report without an account',
  'site.steps.2.body':
    'A category, a short description and a contact are enough. No account; four short steps on one page.',
  'site.steps.3.title': 'The report is meant to reach whoever is nearby',
  'site.steps.3.body':
    'What is built: a staff view where the report appears at once, so crew can search before the train reaches its turnaround. No railway company uses it: today nobody searches. Opt-in alerts for fellow passengers are designed, not built.',

  'site.notify.title': 'Who is notified — and who is not',
  'site.notify.crew': 'Crew on this journey',
  'site.notify.crewNote':
    'In the concept only: today no train crew sees a report. The design shows them reference, category and location, never a description, a contact detail or an identifier.',
  'site.notify.passengers': 'Passengers who opted in',
  'site.notify.passengersNote': 'Opt-in only, same journey only, switchable off at any time.',
  'site.notify.public': 'A public list of found items',
  'site.notify.publicNote': 'No. A public list of recovered items is a shopping list.',
  'site.notify.reward': 'A finder’s reward',
  'site.notify.rewardNote':
    'No. Legally barred — and paying crowds out the very motive it tries to buy.',

  'site.research.title': 'What we hold ourselves to',
  'site.research.lead':
    'Every number on this site carries a source, or it is labelled an assumption. A test requires the source to be on file; it does not check that the source still carries the number.',
  'site.research.published': 'Established',
  'site.research.measured': 'Measured here',
  'site.research.assumption': 'Assumption — not measured',
  'site.research.limit': 'What this does not support',
  'site.research.sources': 'Sources',
  'site.research.noNumber':
    'The widely repeated claim that “reporting within 30 minutes gives over 70% recovery” could not be sourced anywhere. It therefore does not appear on this site.',

  'site.footer.concept': 'Independent concept. Not a service in operation.',
  'site.footer.code': 'Source code',

  'site.status.title': 'What runs, and what is designed',
  'site.status.lead':
    'A concept that does not say which half already exists is a mock-up with better typesetting. So it is stated at every point. “Built” means: it runs in this demonstration, not at a railway company.',
  'site.status.built': 'Built and running',
  'site.status.designed': 'Designed, not built',

  // ── The evidence base (lib/research.ts) ────────────────────────────────────
  'research.items-handed-in.claim':
    'Items handed in to the operator’s lost-property service in a year',
  'research.reunited-share.claim': 'Share of handed-in items reunited with their owner',
  'research.reunited-share.limit':
    'This is the share of items that REACH the service. It says nothing about items never handed in.',
  'research.reports-vs-finds.claim':
    'Loss reports filed each year, against items actually handed in',
  'research.reports-vs-finds.limit':
    'The two figures are counted differently and are not a clean subtraction. They bound the gap; they do not measure it.',
  'research.wallet-return-empty.claim':
    'Strangers who contacted the owner of a wallet containing no money',
  'research.wallet-return-money.claim':
    'Strangers who contacted the owner when the wallet contained money',
  'research.wallet-return-money.limit':
    'Return rates RISE with the value inside — the opposite of what self-interest predicts. Honesty is not the scarce resource.',
  'research.wallet-return-big-money.claim':
    'Strangers who contacted the owner when the wallet held a large sum',
  'research.wallet-channel.claim':
    'Every wallet in the experiment carried a business card with the owner’s email — the finding measures what people do when a channel to the owner exists',
  'research.wallet-channel.limit':
    'An item left on a seat carries no such card. This is the most load-bearing detail of the study for this product, and the one most often dropped when it is cited.',
  'research.wallet-mechanism.claim':
    'The authors attribute returning to altruistic concern plus an aversion to seeing oneself as a thief, both of which strengthen as the loss to the owner grows',
  'research.no-rewards.claim':
    'Paying for prosocial behaviour can reduce it — money crowds out the motive it tries to buy',
  'research.no-rewards.limit':
    'Independently, a Swiss transport operator may not claim a finder’s reward (VPB Art. 77 Abs. 2, SR 745.11). The legal bar comes first; this explains why removing it would still be a mistake.',
  'research.journeys-loaded.claim':
    'Real journeys and calls for one operating day, distilled from the published timetable feed',
  'research.journeys-loaded.limit':
    'One operating day, not a full year. Enough to make the trip picker real, not enough to model demand.',
  'research.time-window.claim':
    'Reporting while still aboard should raise the chance an item is recovered, because the vehicle reaches its terminus within 10–30 minutes, turnaround cleaning follows within 5–15, and another passenger may take the item at any point',
  'research.time-window.limit':
    'Reasoned from mechanism, NOT measured. No published figure links time-to-report to recovery rate; the widely repeated “report within 30 minutes” claim has no traceable source. The product instruments time-to-report so this can eventually be answered rather than asserted.',

  // ── Chrome ─────────────────────────────────────────────────────────────────
  'site.footer.product': 'Lost property',
  'site.footer.legal': 'Legal',
  'site.footer.project': 'This project',
  'site.footer.legalBasis':
    'Items found on a transport operator’s premises must be handed to staff (Civil Code Art. 720 para. 3, SR 210). The operator counts as the finder but may claim no finder’s reward, and must notify a known loser (Passenger Transport Ordinance Art. 77, SR 745.11).',
  'site.footer.retention':
    'Reports, images and contact details carry a deletion deadline as a database column, with a scheduled purge.',
  'site.footer.language': 'Language',

  'site.app.title': 'Try the loss report',
  'site.app.lead':
    'Four short steps, no account: journey, item, place in the vehicle, contact. If you no longer know the journey, it works without one.',
  'site.app.asideTitle': 'What happens next',
  'site.app.asideBody':
    'In this demonstration: the report is stored and appears on a staff view that no railway company uses. Nobody searches, nobody contacts you. You get a reference number.',

  // ── Free-text report assistant ─────────────────────────────────────────────
  'assist.title': 'Rather use your own words?',
  'assist.hint':
    'Describe what happened — the fields below will be filled in from your text. You can change anything. Your text is sent to an external AI service to do this.',
  'assist.placeholder':
    'For example: I left my black rucksack on the IC 8 from Bern to Zurich just before eight this morning, in coach 5.',
  'assist.action': 'Fill in the form',
  'assist.working': 'Reading …',
  'assist.filled': 'Filled in — please check the details before continuing.',
  'assist.nothing': 'Nothing unambiguous could be read from that. Please fill in the form.',
  'assist.unavailable':
    'Text interpretation is not configured in this build. The form works as normal.',
  'assist.failed': 'Text interpretation failed. Please fill in the form.',

  'trip.offset.at': 'at the stated time',
  'trip.offset.before': 'before',
  'trip.offset.after': 'after',
  'trip.source.actual': 'actual',
  'trip.source.timetable': 'timetable',
  'trip.suggest.unknown': 'I don’t know which train it was',
};

export const CATALOGUES: Record<Locale, Record<MessageKey, string>> = { de, fr, it, en };
