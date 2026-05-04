# BotigaOnline 🛒💻

Aquest és el projecte final de curs on hem desenvolupat un e-commerce complet de productes tecnològics utilitzant React i Firebase. 

## Descripció del projecte
La BotigaOnline és una aplicació web (*Single Page Application*) que permet als usuaris navegar per un catàleg de productes electrònics (ordinadors, etc.), veure'n els detalls individuals, afegir-los a un carretó de la compra gestionat globalment, i finalment simular una transacció de pagament totalment integrada mitjançant la passarel·la Stripe.

Les dades dels productes s'allotgen de forma remota a una base de dades en temps real (Firestore) per garantir que el catàleg no està hardcoded.

## Tecnologies utilitzades
- **Frontend Core**: React 18
- **Enrutament**: React Router DOM v6
- **Disseny / UI**: Material-UI (MUI) v6
- **Backend as a Service (BaaS)**: Firebase (servei de Firestore)
- **Passarel·la de pagament**: Stripe (react-stripe-js)
- **Gestió d'estat**: Context API (Gestió global)
- **Persistència local**: `localStorage` (per conservar el carret de la compra)

## Instruccions d'instal·lació

1. **Clonar el repositori**:
   ```bash
   git clone https://github.com/teu-usuari/BotigaOnline.git
   cd BotigaOnline
   ```

2. **Instal·lar les dependències**:
   ```bash
   npm install
   ```

3. **Configurar l'entorn**:
   - Duplica l'arxiu `.env.example` i reanomena'l a `.env` a l'arrel del projecte.
   - Omple el nou arxiu `.env` amb les teves pròpies credencials de Firebase i la teva *Publishable Key* de Stripe en "test mode".

4. **Arrancar el servidor de desenvolupament**:
   ```bash
   npm start
   ```
   L'aplicació estarà disponible a [http://localhost:3000](http://localhost:3000).

## Configuració de Firebase
Aquest projecte requereix una connexió a una col·lecció de Firestore anomenada `productes`.
Per fer-ho funcionar:
1. Vés a la consola de [Firebase](https://console.firebase.google.com/).
2. Crea un nou projecte i activa **Firestore Database** en mode de proves.
3. Vés a configuració del projecte -> General, i genera els paràmetres d'una app web (SDK).
4. Posa aquestes claus exactes al teu fitxer `.env` utilitzant els noms de variables detallats a l'arxiu `.env.example`.
*(Nota: Les credencials personals mai s'han de pujar al repositori per seguretat. Ja s'han exclòs mitjançant `.gitignore`).*

## Captures de pantalla de cada pàgina
*(Nota per a l'alumne: Has d'adjuntar captures de pantalla reals funcionant al teu ordinador o substituir aquests espais en blanc quan facis el document PDF de la pràctica)*.

1. **Pàgina d'Inici (Catàleg)**: *(Afegeix imatge de ProductCatalog.jsx aquí)*
2. **Pàgina de Detall del Producte**: *(Afegeix imatge de ProductDetail.jsx aquí)*
3. **Carretó de la Compra**: *(Afegeix imatge de ShoppingCart.jsx aquí)*
4. **Formulari de Pagament i Checkout**: *(Afegeix imatge de Checkout.jsx mostrant Stripe aquí)*
5. **Confirmació d'Èxit**: *(Afegeix imatge de Confirmation.jsx aquí)*

![Pàgina principal amb les opcions de compra](/img/PagInici.png)
![Pàgina amb les dades del objecta seleccionat](/img/Dades.png)
![Pàgina del carrito la cual mostra els objectes que es compraran](/img/carrito.png)
![Pàgina per omplir la informacio per procedir amb la compra](/img/compra.png)
![Pàgina de validacio de la compra](/img/validacio.png)

## Dificultats trobades i solucions
Durant el desenvolupament de l'aplicació van aparèixer diversos reptes destacables:
- **Disposició de la graella (MUI v6)**: El comportament de l'element `<Grid>` va donar problemes de col·lapse (els elements es posaven l'un sobre l'altre o es reduïen dràsticament). Es va resoldre canviant l'enfocament i utilitzant el component `<Box>` dissenyat amb estructures explícites de *Flexbox*.
- **Càrrega de targetes amb Stripe**: En incrustar elements iframes a les pàgines React pot provocar talls visuals del text, però es va solucionar ajustant els paràmetres d'estil i llevant les opcions de `padding` de l'API de Stripe per basar-nos només en les estructures dels divisors propis.

## Possibles millores futures
- Afegir l'opció de gestió de perfils per crear usuaris on poder revisar l'historial complet de comandes anteriors mitjançant Firebase Authentication.
- Connectar la Pàgina de Confirmació de comanda de veritat a la base de dades Firestore de manera que redueixi la xifra real destock dels productes un cop han estat venuts.
- Suport Multi-idioma utilitzant llibreries com `react-i18next`.
