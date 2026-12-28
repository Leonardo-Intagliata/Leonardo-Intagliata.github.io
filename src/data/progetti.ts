import type { ImageMetadata } from 'astro';
import bussolaRisposta from '../assets/lavori/bussola-risposta.webp';
import bussolaRifiuto from '../assets/lavori/bussola-rifiuto.webp';
import bussolaClaude from '../assets/lavori/bussola-claude.webp';
import bussolaCollaudo from '../assets/lavori/bussola-collaudo.webp';
import sitoHome from '../assets/lavori/sito-home.webp';
import sitoTecnologie from '../assets/lavori/sito-tecnologie.webp';
import sitoTelefono from '../assets/lavori/sito-telefono.webp';

// Progetti della pagina Lavori. Per aggiungerne uno copia un blocco { ... }.
// "id" diventa l'indirizzo diretto della finestra: /lavori#bussola
export interface Progetto {
	id: string;
	titolo: string;
	stato: 'In sviluppo' | 'Fase finale' | 'Completato' | 'In programma' | 'Privato';
	/** Una o due righe, mostrate nella scheda */
	sintesi: string;
	/** Paragrafi mostrati nella finestra */
	racconto: string[];
	/** Elenco facoltativo dentro la finestra */
	punti?: { titolo: string; voci: string[]; /** true se le voci sono passaggi in sequenza */ numerati?: boolean };
	tecnologie: string[];
	/** La prima immagine non verticale fa anche da copertina della scheda */
	immagini?: { src: ImageMetadata; alt: string; didascalia: string; verticale?: boolean }[];
	/** Riga di precisazione mostrata sopra le immagini */
	notaImmagini?: string;
	/** Disegno illustrativo, per i progetti di cui non si mostrano schermate */
	illustrazione?: 'mercati' | 'clienti';
	link?: { testo: string; href: string }[];
	/** Occupa tutta la larghezza della griglia */
	largo?: boolean;
}

export const progetti: Progetto[] = [
	{
		id: 'bussola',
		titolo: 'Bussola · assistente documentale RAG',
		stato: 'Completato',
		sintesi:
			"Risponde alle domande dei dipendenti di un'azienda usando solo i documenti interni, e indica sempre da dove arriva ogni informazione.",
		racconto: [
			"Nelle aziende le risposte spesso esistono già, sepolte tra procedure, manuali e policy. Bussola le recupera: si scrive una domanda in italiano e si riceve una risposta costruita soltanto sui documenti interni, con le fonti citate.",
			"Per svilupparla ho usato un'azienda fittizia, Meridiana Componenti, con i suoi reparti e i suoi permessi. Su 40 domande di prova non ha mai mostrato un documento a chi non era autorizzato a leggerlo.",
			"La versione 0.6.0 è completa e si usa tramite API o da Claude Desktop, grazie al server MCP. Funziona in locale con Docker, con gli accorgimenti di un ambiente vero: HTTPS, identità da token firmato e un backup giornaliero ripristinato ogni volta per prova. Non l'ho pubblicata in cloud per evitare i costi di hosting.",
		],
		punti: {
			titolo: 'Cosa succede a ogni domanda',
			numerati: true,
			voci: [
				"La ricerca semantica considera solo i documenti che l'utente è autorizzato a leggere.",
				'Il modello linguistico risponde a partire dai passaggi trovati e li cita.',
				"Se i documenti non bastano, lo dichiara e indica l'ufficio a cui rivolgersi.",
			],
		},
		tecnologie: ['Python', 'LangChain', 'FastAPI', 'PostgreSQL + pgvector', 'MCP', 'Ollama', 'Langflow', 'Docker'],
		link: [{ testo: 'Codice su GitHub', href: 'https://github.com/Leonardo-Intagliata/bussola-rag' }],
		// Riproduzioni grafiche di risposte reali della versione 0.6.0 (28/12/2026)
		immagini: [
			{
				src: bussolaRisposta,
				alt: 'Domanda: come si gestisce una non conformità su un lotto in uscita? Bussola risponde con sei passaggi, dal blocco entro 1 ora alla notifica al cliente entro 48 ore, e cita la pagina 2 della procedura PQ-08.',
				didascalia: 'Una risposta costruita sulla procedura PQ-08, con la pagina citata',
			},
			{
				src: bussolaRifiuto,
				alt: 'Richiesta API sul piano di capacità produttiva 2027, un documento riservato. Bussola risponde di non aver trovato informazioni nei documenti accessibili, non mostra fonti e indica di rivolgersi alla Produzione.',
				didascalia: "Una domanda su un documento riservato: all'utente non arriva nulla, nemmeno il titolo",
			},
			{
				src: bussolaClaude,
				alt: 'In Claude Desktop, tramite lo strumento chiedi_a_bussola, la risposta sulle coppie di serraggio dei raccordi R-200: da 35 Nm per G 1/4 a 180 Nm per G 1, con le fonti.',
				didascalia: 'La stessa Bussola usata da Claude Desktop tramite MCP',
			},
			{
				src: bussolaCollaudo,
				alt: 'Risultati di collaudo: 0 violazioni dei permessi, fonte giusta in 30 domande su 30, 35 risposte corrette su 40 e 5 incomplete, 297 test automatici.',
				didascalia: 'I risultati dei test, compresi i limiti del modello locale',
			},
		],
		notaImmagini: 'Riproduzioni grafiche di risposte reali della versione 0.6.0. Azienda e documenti sono fittizi.',
		largo: true,
	},
	{
		id: 'portfolio',
		titolo: 'Sito portfolio personale',
		stato: 'Completato',
		sintesi: 'Il sito che stai guardando: responsive, veloce e pubblicato in automatico a ogni modifica.',
		racconto: [
			'Volevo una presentazione da affiancare al CV, che mostrasse un lavoro concreto oltre a descriverlo. Le pagine sono generate in anticipo da Astro, quindi arrivano al browser già pronte e con pochissimo JavaScript.',
			'A ogni push GitHub Actions compila il sito e lo pubblica su GitHub Pages.',
		],
		punti: {
			titolo: 'Dettagli a cui ho badato',
			voci: [
				'Barra laterale su computer, che su telefono diventa un menu in basso.',
				'Contenuti leggibili anche con JavaScript disattivato.',
				'Navigazione da tastiera e animazioni ridotte per chi le disattiva nel sistema.',
			],
		},
		tecnologie: ['Astro', 'Tailwind CSS', 'GitHub Actions', 'GitHub Pages'],
		immagini: [
			{ src: sitoHome, alt: 'Pagina iniziale del portfolio su computer, con foto, ruolo e pulsanti', didascalia: 'La pagina iniziale su computer' },
			{ src: sitoTecnologie, alt: "Pagina Tecnologie con l'area Intelligenza artificiale aperta e un esempio di prompt", didascalia: "La pagina Tecnologie con un'area aperta" },
			{ src: sitoTelefono, alt: 'Pagina iniziale del portfolio su telefono, con il menu in basso', didascalia: 'La stessa pagina iniziale su telefono', verticale: true },
		],
		link: [{ testo: 'Codice su GitHub', href: 'https://github.com/Leonardo-Intagliata/Leonardo-Intagliata.github.io' }],
		largo: true,
	},
	{
		id: 'mercati-finanziari',
		titolo: 'Analisi dei mercati finanziari',
		stato: 'Privato',
		sintesi: "Progetto personale in Python sull'analisi di dati finanziari.",
		racconto: [
			"Un progetto personale in Python sull'analisi di dati finanziari, che porto avanti nel tempo libero.",
			'Codice e metodo non sono pubblici: ne parlo volentieri a un colloquio.',
		],
		tecnologie: ['Python', 'Analisi dati'],
		illustrazione: 'mercati',
	},
	{
		id: 'ricerca-clienti',
		titolo: 'Ricerca automatizzata di clienti',
		stato: 'Privato',
		sintesi: "Un'applicazione che individua potenziali clienti in una zona scelta.",
		racconto: [
			"Un'applicazione che individua potenziali clienti in una zona scelta di volta in volta, pensata per non conservare i dati di nessuno.",
			'Il codice non è pubblico: ne parlo volentieri a un colloquio.',
		],
		tecnologie: ['Automazione', 'Privacy by design'],
		illustrazione: 'clienti',
	},
];

export const coloreStato: Record<Progetto['stato'], string> = {
	'In sviluppo': 'border-amber-400/30 bg-amber-950 text-amber-300',
	'Fase finale': 'border-sky-400/30 bg-sky-950 text-sky-300',
	Completato: 'border-emerald-400/30 bg-emerald-950 text-emerald-300',
	'In programma': 'border-slate-500/40 bg-slate-800 text-slate-300',
	Privato: 'border-violet-400/30 bg-violet-950 text-violet-300',
};
