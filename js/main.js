const odpowiedz=prompt("Podaj haslo: ");
if (odpowiedz!==haslo)
{
    document.body.style.display = "block";
    document.documentElement.innerHTML = `
        <!DOCTYPE html>
        <html lang="pl">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <link rel="stylesheet" href="../../css/style.css">
            <link rel="preconnect" href="https://fonts.googleapis.com">
            <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
            <link href="https://fonts.googleapis.com/css2?family=Gwendolyn:wght@400;700&family=Lato:ital,wght@0,100;0,300;0,400;0,700;0,900;1,100;1,300;1,400;1,700;1,900&display=swap" rel="stylesheet">
            <link href="https://fonts.googleapis.com/css2?family=Lato:wght@300;400;700&display=swap" rel="stylesheet">
            <title>Niepoprawne haslo!</title>
        </head>
        <body style="display: block !important;">
            <div class="calyEkran" style="flex-direction: column !important;">
                <h1 style="background-color: rgba(12,24,24,.9); padding: 20px 50px 20px 50px; border-radius: 20px;">Niepoprawne hasło!</h1>
                <a href="../../index.html" style="background-color: rgba(12,24,24,.7); padding: 10px;"><h2>Wróć do strony głównej kalendarza</h2></a>
            </div>
        </body>
        </html>
    `;
}
else
{
    document.body.style.display = "block";
}

function fajerwerki() {
    confetti({
        particleCount: 150,
        spread: 100,
        startVelocity: 45,
        origin: { y: 0.6 },
        colors: ["#ff0000", "#ffd700", "#00ff00", "#0099ff", "#ff00ff"]
    });

    setTimeout(() => {
        confetti({
            particleCount: 100,
            spread: 150,
            startVelocity: 35,
            origin: { x: 0.1, y: 0.6 }
        });

        confetti({
            particleCount: 100,
            spread: 150,
            startVelocity: 35,
            origin: { x: 0.9, y: 0.6 }
        });
    }, 300);
}