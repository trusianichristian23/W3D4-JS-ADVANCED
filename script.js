// Dichiarazione di un array vuoto che ospiterà i dati degli utenti recuperati dall'API
let usersList = [];

// Selezione degli elementi del DOM: il corpo della tabella, l'input di ricerca e il menu a tendina dei filtri
const tableBody = document.getElementById('userTableBody');
const searchInput = document.getElementById('searchInput');
const filterSelector = document.getElementById('filterSelector');

// Funzione asincrona per caricare i dati degli utenti dall'endpoint esterno
async function loadUsers() {
    try {
        // Esegue la richiesta HTTP GET all'API di test JSONPlaceholder
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        
        // Se la risposta non è andata a buon fine (status non 200-299), lancia un errore
        if (!response.ok) throw new Error('Errore API');
        
        // Converte il corpo della risposta da formato JSON a un array di oggetti JavaScript
        usersList = await response.json();
        
        // Invia i dati ottenuti alla funzione di visualizzazione
        displayUsers(usersList);
        
    } catch (error) {
        // In caso di errore, mostra un messaggio di avviso rosso all'interno della tabella
        tableBody.innerHTML = `<tr><td colspan="3" class="text-center text-danger py-4">Errore nel caricamento.</td></tr>`;
    }
}

// Funzione per generare e inserire le righe HTML nella tabella in base ai dati forniti
function displayUsers(users) {
    // Svuota il contenuto attuale della tabella prima di inserire i nuovi dati
    tableBody.innerHTML = "";

    // Se l'array passato è vuoto (nessun risultato dalla ricerca), mostra un messaggio di cortesia
    if (users.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="3" class="text-center py-4 text-muted">Nessun utente trovato</td></tr>`;
        return; // Esce dalla funzione
    }

    // Cicla attraverso ogni oggetto "user" presente nell'array
    users.forEach(user => {
        // Crea una stringa HTML contenente i dati dell'utente (nome, username ed email)
        const row = `
            <tr>
                <td><strong>${user.name}</strong></td>
                <td><span class="badge bg-light text-dark border">${user.username}</span></td>
                <td>${user.email}</td>
            </tr>
        `;
        // Aggiunge la riga appena creata in fondo al corpo della tabella
        tableBody.innerHTML += row;
    });
}

// Funzione che gestisce la logica di filtraggio in base all'input dell'utente
function handleFilter() {
    // Prende il valore scritto dall'utente e lo trasforma in minuscolo per un confronto non case-sensitive
    const searchTerm = searchInput.value.toLowerCase();
    
    // Identifica quale proprietà filtrare (nome, username o email) in base alla scelta nel select
    const propertyToFilter = filterSelector.value; 

    // Crea un nuovo array contenente solo gli utenti che soddisfano i criteri di ricerca
    const filteredArray = usersList.filter(user => {
        // Accede alla proprietà dell'oggetto utente in modo dinamico usando le parentesi quadre
        const userValue = user[propertyToFilter].toLowerCase();
        
        // Verifica se il valore dell'utente contiene la stringa cercata
        return userValue.includes(searchTerm);
    });

    // Aggiorna la tabella visualizzando solo i risultati filtrati
    displayUsers(filteredArray);
}

// Aggiunge un "ascoltatore" all'input di ricerca: scatta ogni volta che l'utente digita un carattere
searchInput.addEventListener('input', handleFilter);

// Aggiunge un "ascoltatore" al selettore: scatta quando l'utente cambia la categoria di ricerca
filterSelector.addEventListener('change', handleFilter);

// Avvia il processo iniziale di caricamento dati all'apertura della pagina
loadUsers();