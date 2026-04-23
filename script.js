// Daten aus localStorage laden
let alleEintraege = JSON.parse(localStorage.getItem('rechnerDaten')) || [];

// Event-Listener beim Laden der Seite hinzufügen
document.addEventListener('DOMContentLoaded', function() {
    // Geschlecht-Auswahl
    document.getElementById('opt-m').addEventListener('click', () => selectGeschlecht('m'));
    document.getElementById('opt-w').addEventListener('click', () => selectGeschlecht('w'));

    // Shape-Auswahl
    document.getElementById('opt-ektomorph').addEventListener('click', () => selectShape('ektomorph'));
    document.getElementById('opt-mesomorph').addEventListener('click', () => selectShape('mesomorph'));
    document.getElementById('opt-endomorph').addEventListener('click', () => selectShape('endomorph'));

    // Buttons
    document.querySelector('.btn-calc').addEventListener('click', berechnen);
    document.querySelector('.btn-reset').addEventListener('click', neueMessung);
    document.querySelector('.btn-list').addEventListener('click', () => listeAnzeigen());
    document.querySelector('.btn-download').addEventListener('click', exportToCSV);
    document.querySelector('.btn-clear').addEventListener('click', datenLoeschen);
    document.querySelector('.btn-korrektur').addEventListener('click', letztenEintragKorrigieren);

    // Modal schließen
    document.querySelector('.close').addEventListener('click', () => document.getElementById('korrekturModal').style.display = 'none');
    window.addEventListener('click', (event) => {
        if (event.target === document.getElementById('korrekturModal')) {
            document.getElementById('korrekturModal').style.display = 'none';
        }
    });
});

function selectGeschlecht(geschlecht) {
    document.getElementById('geschlecht').value = geschlecht;
    document.getElementById('opt-m').classList.remove('selected');
    document.getElementById('opt-w').classList.remove('selected');
    document.getElementById('opt-' + geschlecht).classList.add('selected');
}

function selectShape(shape) {
    document.getElementById('form').value = shape;
    document.querySelectorAll('#opt-ektomorph, #opt-mesomorph, #opt-endomorph').forEach(el => el.classList.remove('selected'));
    document.getElementById('opt-' + shape).classList.add('selected');
}

function neueMessung() {
    document.getElementById('groesse').value = '';
    selectGeschlecht('m');
    selectShape('ektomorph');
    document.getElementById('alter').selectedIndex = 0;
    document.getElementById('ergebnis').innerHTML = 'Die Werte erscheinen hier.';
    document.getElementById('erfolgsMeldung').style.display = 'none';
}

function berechnen() {
    const groesseInput = document.getElementById('groesse');
    const groesse = parseInt(groesseInput.value);
    const geschlecht = document.getElementById('geschlecht').value;
    const form = document.getElementById('form').value;
    const alter = document.getElementById('alter').value;
    const ergebnisDiv = document.getElementById('ergebnis');

    // Validierung
    if (isNaN(groesse) || groesse < 160 || groesse > 250) {
        ergebnisDiv.innerHTML = "Bitte eine gültige Größe zwischen 160 und 250 cm eingeben.";
        groesseInput.style.borderColor = 'red';
        return;
    } else {
        groesseInput.style.borderColor = '';
    }

    let idx = 0;
    if (groesse <= 165) idx = 0;
    else if (groesse <= 170) idx = 1;
    else if (groesse <= 175) idx = 2;
    else if (groesse <= 180) idx = 3;
    else if (groesse <= 185) idx = 4;
    else if (groesse <= 190) idx = 5;
    else idx = 6;

    const daten = {
        "ektomorph": {
            "m": [["1", "3", "2"], ["1", "4", "2"], ["2", "5", "3"], ["2", "6", "3"], ["3", "7", "4"], ["4", "8", "4"], ["5", ">8", "5"]],
            "w": [["0", "1", "1"], ["1", "2", "2"], ["1", "3", "2"], ["2", "4", "3"], ["3", "5", "4"], ["4", "6", "4"], ["5", ">6", "5"]]
        },
        "mesomorph": {
            "m": [["2", "3", "2"], ["2", "4", "2"], ["3", "5", "3"], ["4", "6", "4"], ["5", "7", "5"], ["6", "8", "5"], ["6", ">8", "5"]],
            "w": [["0", "1", "1"], ["1", "2", "2"], ["2", "3", "2"], ["3", "4", "3"], ["3", "5", "4"], ["4", "6", "4"], ["4", ">6", "5"]]
        },
        "endomorph": {
            "m": [["2", "3", "2"], ["3", "4", "2"], ["4", "5", "3"], ["5", "6", "4"], ["6", "7", "5"], ["7", "8", "5"], ["7", ">8", "5"]],
            "w": [["1", "1", "1"], ["2", "2", "2"], ["2", "3", "2"], ["3", "4", "3"], ["4", "5", "4"], ["5", "6", "4"], ["5", ">6", "5"]]
        }
    };

    const werte = daten[form][geschlecht][idx];

    ergebnisDiv.innerHTML = `
        <strong>Aktuelles Ergebnis:</strong>

        <div class="result-wrapper">
            <div class="result-item">
                <img src="Schulterpads1.png" alt="Schulterpads" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iI2VlZSIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBkb21pbmFudC1iYXNlbGluZT0ibWlkZGxlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj4xPC90ZXh0Pjwvc3ZnPg=='">
                <div class="result-text">Schulterpads<strong>${werte[0]}</strong></div>
            </div>

            <div class="result-item">
                <img src="Körperlänge2.png" alt="Oberkörperlänge" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iI2VlZSIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBkb21pbmFudC1iYXNlbGluZT0ibWlkZGxlIj4yPC90ZXh0Pjwvc3ZnPg=='">
                <div class="result-text">Oberkörper<strong>${werte[1]}</strong></div>
            </div>

            <div class="result-item">
                <img src="Armlänge3.png" alt="Armlänge" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iI2VlZSIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBkb21pbmFudC1iYXNlbGluZT0ibWlkZGxlIj4zPC90ZXh0Pjwvc3ZnPg=='">
                <div class="result-text">Armlänge<strong>${werte[2]}</strong></div>
            </div>
        </div>
    `;

    const jetzt = new Date();
    const datum = jetzt.toLocaleDateString('de-DE');
    const zeit = jetzt.toLocaleTimeString('de-DE');
    const zeitstempel = `${datum} ${zeit}`;

    const neueId = alleEintraege.length + 1;
    const neueZeile = `${zeitstempel},${neueId},${groesse},${geschlecht},${form},${alter},${werte[0]},${werte[1]},${werte[2]},-`;
    alleEintraege.push(neueZeile);
    localStorage.setItem('rechnerDaten', JSON.stringify(alleEintraege));

    // Erfolgsmeldung anzeigen
    const meldung = document.getElementById('erfolgsMeldung');
    meldung.style.display = 'block';
    setTimeout(() => {
        meldung.style.display = 'none';
    }, 2500);

    const listenDiv = document.getElementById('listenAnsicht');
    if(listenDiv.style.display === "block") {
        listeAnzeigen(true);
    }
}

function letztenEintragKorrigieren() {
    if (alleEintraege.length === 0) {
        alert("Es gibt noch keinen Eintrag, den du korrigieren könntest.");
        return;
    }

    // Modal anzeigen
    document.getElementById('korrekturModal').style.display = 'block';
    document.getElementById('korrekturInput').value = '';
}

function submitKorrektur() {
    const eingabe = document.getElementById('korrekturInput').value.trim();
    if (eingabe === "") {
        alert("Bitte gib eine Korrektur ein.");
        return;
    }

    const sichereEingabe = eingabe.replace(/,/g, ";");

    let letzterEintrag = alleEintraege[alleEintraege.length - 1];
    let werte = letzterEintrag.split(',');

    if (werte.length >= 10) {
        werte[9] = sichereEingabe;
    } else {
        werte[8] = sichereEingabe;
    }

    alleEintraege[alleEintraege.length - 1] = werte.join(',');
    localStorage.setItem('rechnerDaten', JSON.stringify(alleEintraege));

    document.getElementById('korrekturModal').style.display = 'none';

    const listenDiv = document.getElementById('listenAnsicht');
    if(listenDiv.style.display === "block") {
        listeAnzeigen(true);
    }

    alert("Korrektur wurde gespeichert!");
}

function listeAnzeigen(nurAktualisieren = false) {
    const listenDiv = document.getElementById('listenAnsicht');

    if (alleEintraege.length === 0) {
        listenDiv.innerHTML = "<em>Es sind noch keine Daten gespeichert.</em>";
        listenDiv.style.display = "block";
        return;
    }

    let html = "<h3>Gespeicherte Daten:</h3><table>";
    html += "<tr><th>Zeit</th><th>ID</th><th>Größe</th><th>Geschlecht</th><th>Form</th><th>Alter</th><th>Pads</th><th>Oberkörper</th><th>Armlänge</th><th>Korrektur</th></tr>";

    alleEintraege.forEach(eintrag => {
        const werte = eintrag.split(',');
        let idText, groesse, geschlecht, form, alter, pads, oberkoerper, armlaenge, korrekturText;

        if (werte.length >= 10) {
            idText = werte[1];
            groesse = werte[2];
            geschlecht = werte[3];
            form = werte[4];
            alter = werte[5];
            pads = werte[6];
            oberkoerper = werte[7];
            armlaenge = werte[8];
            korrekturText = werte[9] ? werte[9] : "-";
        } else {
            idText = "alt";
            groesse = werte[1];
            geschlecht = werte[2];
            form = werte[3];
            alter = werte[4];
            pads = werte[5];
            oberkoerper = werte[6];
            armlaenge = werte[7];
            korrekturText = werte[8] ? werte[8] : "-";
        }

        html += `<tr>
            <td>${werte[0]}</td>
            <td>${idText}</td>
            <td>${groesse} cm</td>
            <td>${geschlecht}</td>
            <td>${form}</td>
            <td>${alter}</td>
            <td>${pads}</td>
            <td>${oberkoerper}</td>
            <td>${armlaenge}</td>
            <td>${korrekturText}</td>
        </tr>`;
    });

    html += "</table>";
    listenDiv.innerHTML = html;

    if (!nurAktualisieren) {
        if (listenDiv.style.display === "none" || listenDiv.style.display === "") {
            listenDiv.style.display = "block";
        } else {
            listenDiv.style.display = "none";
        }
    }
}

function exportToCSV() {
    if (alleEintraege.length === 0) {
        alert("Es sind noch keine Daten zum Herunterladen vorhanden.");
        return;
    }
    const header = "Zeitstempel,ID,Groesse,Geschlecht,Koerperform,Altersgruppe,Schulterpads,Oberkoerperlaenge,Armlaenge,Korrektur\n";
    const inhalt = header + alleEintraege.join("\n");
    const blob = new Blob([inhalt], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", "rechner_ergebnisse.csv");
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

function datenLoeschen() {
    if(confirm("Alle Eingaben und gesammelten Daten löschen?")) {
        alleEintraege = [];
        localStorage.removeItem('rechnerDaten');
        document.getElementById('groesse').value = '';
        document.getElementById('ergebnis').innerHTML = 'Die Werte erscheinen hier.';
        document.getElementById('listenAnsicht').style.display = 'none';
        alert("Alles geleert.");
    }
}