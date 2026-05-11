let grozs = JSON.parse(localStorage.getItem('mansGrozs')) || [];

function atjaunotGrozu() {
    const saraksts = document.getElementById('groza-lietas');
    const kopsumma = document.getElementById('gala-cena');

    if (saraksts) {
        if (grozs.length === 0) {
            saraksts.innerHTML = "<p>Grozs šobrīd ir tukšs.</p>";
            if (kopsumma) kopsumma.innerText = "0.00";
        } else {
            let html = "";
            let summa = 0;
            grozs.forEach((prece) => {
                summa += prece.cena;
                html += `<p><span>🌸 ${prece.vards}</span> <span>€${prece.cena.toFixed(2)}</span></p>`;
            });
            saraksts.innerHTML = html;
            if (kopsumma) kopsumma.innerText = summa.toFixed(2);
        }
    }
}

document.querySelectorAll('.pievienot-grozam').forEach(poga => {
    poga.onclick = function () {
        const vards = this.getAttribute('data-vards');
        const cena = parseFloat(this.getAttribute('data-cena'));

        grozs.push({ vards: vards, cena: cena });

        localStorage.setItem('mansGrozs', JSON.stringify(grozs));

        alert(vards + " pievienots grozam!");
        atjaunotGrozu();
    };
});

window.onload = atjaunotGrozu;

function iztuksotGrozu() {
    if (confirm("Vai tiešām iztīrīt?")) {
        localStorage.removeItem('mansGrozs');
        grozs = [];
        location.reload();
    }
}