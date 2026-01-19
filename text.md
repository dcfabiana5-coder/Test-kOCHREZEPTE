Was ist ein Cookie?
•	Ein Cookie ist eine kleine Datei, die eine Webseite in deinem Browser speichert.
•	Sie merkt sich zum Beispiel Login-Daten, Einstellungen oder welche Seiten du besucht hast.
•	Manche Cookies sind notwendig, andere für Analysen (Analytics) oder Werbung.
•	 
Warum gibt es Cookie-Banner?
•	Datenschutzgesetze (z. B. DSGVO) verlangen, dass Nutzer informiert werden und zustimmen, bevor nicht-notwendige Cookies gespeichert werden.
•	Ein Cookie-Banner zeigt, welche Cookies genutzt werden und erlaubt es dir, sie zu akzeptieren oder abzulehnen.
Beispiele für Cookie-Banner
•	Viele Webseiten haben ein kleines Banner unten oder oben auf der Seite.
•	Typische Beispiele:
o	„Wir verwenden Cookies für Analytics und Werbung. Alles akzeptieren / Ablehnen“
o	Ein Banner mit einzelnen Schaltern für Analytics.

Reflexion
A. Verständnis
Was ist ein Cookie und wer stellt es aus?
Ein Cookie ist eine kleine Datei, die	 Infos über mich speichert, z. B. Einstellungen oder ob ich eingeloggt bin. Das Cookie wird von der Webseite erstellt, die ich besuche – oder von Diensten, die die Seite nutzt (z. B. Analytics).
Wo speichert der Browser ein Cookie?
Der Browser speichert Cookies lokal auf meinem Gerät. Jede Webseite hat ihren eigenen Cookie-Bereich.
Wo im Code wird das Cookie gesetzt?
Das passiert im Backend über Set-Cookie.
B. Umsetzung:
Wie hat React/Next.js die Anzeige gesteuert?
Die Anzeige wurde über einen React-Zustand gesteuert. Die App prüft beim Laden, ob schon ein Eintrag existiert. Wenn nicht, zeigt sie der Banner.
Wie wurde der Zustand gespeichert?
Die Entscheidung (akzeptiert oder abgelehnt) wurde im "localStorage" oder als Cookie gespeichert.
C. Umsetzung:
Welcher Prompt hat mir am meisten geholfen?
Der Prompt, in dem ich nach einem einfachen Cookie-Banner-Code gefragt habe. Der hat mir die Basis gegeben.
Was war korrekt an der Antwort, was nicht?
Die Erklärungen zu Cookies waren korrekt. Die erste Version des Codes war aber zu lang und musste vereinfacht werden.
Was war unklar und wie habe ich nachgehakt?
Der Stil des Banners war nicht so, wie ich ihn wollte. Darum habe ich nochmal nachgefragt und genauer gesagt, wie der Banner aussehen soll.
Wie würde ich den Prompt verbessern?
Ich würde von Anfang an klar sagen, wie minimal der Code sein soll und welche Farben oder Texte ich will. Dann gibt es weniger Anpassungen.
