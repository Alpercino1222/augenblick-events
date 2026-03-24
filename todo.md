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
