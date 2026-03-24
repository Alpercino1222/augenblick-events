# Augenblick Events - Dashboard TODO

## Phase 1: Datenbank Schema
- [x] Schema für Anfragen (inquiries) erstellen
- [x] Schema für Rechnungen (invoices) erstellen
- [x] pnpm db:push ausführen

## Phase 2: Backend API
- [x] Dashboard Router (Statistiken, Anfragen-Liste)
- [x] Anfragen Router (CRUD, Status-Update, Notizen)
- [x] Rechnungen Router (CRUD)
- [x] Kontaktformular API (Anfragen speichern)
- [x] Owner-Benachrichtigung bei neuer Anfrage

## Phase 3: Admin Dashboard Frontend
- [x] Login-Seite (/admin/login)
- [x] Dashboard Übersicht (/admin) - Stats + letzte Anfragen
- [x] Anfragen-Liste mit Filter
- [x] Anfragen-Detail mit Status-Update + Notizen

## Phase 4: Rechnungen Frontend
- [x] Rechnungen-Seite (/admin/rechnungen)
- [x] Rechnung erstellen (aus Anfrage)
- [x] Rechnung bearbeiten (Positionen hinzufügen)
- [x] PDF-Export / Drucken

## Phase 5: Kontaktformular
- [x] Home-Seite Formular → API statt FormSubmit
- [ ] Business-Seite Formular → API statt FormSubmit

## Phase 6: Abschluss
- [x] Tests schreiben (7 Tests, alle bestanden)
- [ ] Checkpoint speichern

## Bugfixes
- [x] Nach Login wird Startseite statt Admin-Dashboard angezeigt (OAuth Redirect-Fix)
- [x] Mobile Sidebar: standardmäßig eingeklappt, per Hamburger-Menü ausklappbar
- [x] Logo in Rechnung einfügen (Augenblick Events Logo im Rechnungs-Header)
- [x] BUG: E-Mail-Benachrichtigung geht an Manus statt an info@augenblick-events.de (FormSubmit + DB dual)
- [x] BUG: Gewähltes Paket wird nicht im Kontaktformular/Anfrage gespeichert
- [x] BUG: Euro-Zeichen wird als \u20ac angezeigt statt €
- [x] BUG: NaN bei MwSt. und Gesamtbetrag in der Rechnungs-Zusammenfassung
- [x] BUG: FormSubmit E-Mail an info@augenblick-events.de kommt nicht an – nur Manus-Benachrichtigung

## Rechnung Redesign
- [x] Rechnung: Layout wie J-Company (Logo links, RECHNUNG rechts, Empfänger, Tabelle, Gesamtbetrag-Block, Bankverbindung, Footer)
- [x] Rechnung: Kleinunternehmerregelung Checkbox (§ 19 UStG, keine MwSt.)
- [x] Rechnung: NaN-Bug bei MwSt./Gesamtbetrag final beheben
- [x] Rechnung: Bankverbindung N26 (IBAN: DE12 1001 1001 2339 9038 26) fest einbauen
- [x] Rechnung: Logo sichtbar machen (kein weiß auf weiß)
