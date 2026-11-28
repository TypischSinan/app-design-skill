# App Design Skill

Ein UI/UX-Skill für Coding-Agenten wie Codex, Claude Code und Cursor. Er hilft beim Gestalten und Überarbeiten von Apps für iOS, Android und das Web. Ausgangspunkt ist die Entscheidung, die jemand auf einem Bildschirm treffen muss.

![App Design Skill von TypischSinan. Die Abfahrtstafel und die Detailansicht zeigen einen simulierten Gleiswechsel.](artwork/cover.png)

**[Demo ausprobieren](https://typischsinan.github.io/app-design-skill/)** · [Skill lesen](skills/app-design/SKILL.md) · [English](README.md)

## Ein Gleiswechsel als Designprobe

Du hast sechs Minuten, um in Berlin den Zug nach Hamburg zu erwischen. Auf der Abfahrtstafel fällt die Uhrzeit **08:42** zuerst ins Auge. Öffne den Zug und wähle **Simulate platform change**. Das neue Gleis **11** erscheint dort, wo du es vor dem Einsteigen brauchst. Das bisherige Gleis **8** bleibt zum Vergleich sichtbar. Auch nach der Rückkehr zur Abfahrtstafel stimmt die Anzeige. Alle Fahrplandaten sind simuliert.

## Installation

Führe diesen Befehl im Projektverzeichnis aus und wähle deinen Coding-Agenten aus.

```sh
npx skills add TypischSinan/app-design-skill --skill app-design
```

Für eine manuelle Installation kopierst du den gesamten [Skill-Ordner](skills/app-design) in das Skill-Verzeichnis deines Agenten. Bei Codex liegt die Einstiegsdatei im Projekt anschließend unter `.agents/skills/app-design/SKILL.md`.

## Drei Aufgaben zum Ausprobieren

- **Entwerfen.** „Nutze $app-design für eine mobile App, mit der Ranger Schäden am Weg erfassen. Foto und Notiz müssen bei einem Funkloch erhalten bleiben.“
- **Überarbeiten.** „Nutze $app-design für unsere Rechnungsfreigabe. Die älteste überfällige Rechnung, ihr Betrag und der Lieferant müssen auf dem Handy sofort erkennbar sein. Nutze unsere bestehenden Komponenten.“
- **Begutachten.** „Prüfe mit $app-design diese beiden Screens. Benenne die Stelle, an der die nächste Aktion unklar wird, und schlage die kleinste wirksame Änderung vor.“

## Was im Repository steckt

Der Skill enthält eigene Entscheidungshilfen für [visuelle Hierarchie](skills/app-design/references/composition.md), [Plattformkonventionen](skills/app-design/references/platforms.md) und [unterbrochene Abläufe](skills/app-design/references/recovery.md). Im [Vergleich der fünf GitHub-Vorbilder](research/design-skills.md) sind untersuchte Versionen, Lizenzen und die übernommenen Grundideen dokumentiert. Mit den [Testaufgaben](evaluations/briefs.md) kannst du den Skill auf deinem eigenen Modell erproben.

Von [TypischSinan](https://github.com/TypischSinan) unter der [MIT-Lizenz](LICENSE) veröffentlicht.
