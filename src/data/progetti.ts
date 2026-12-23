import type { ImageMetadata } from 'astro';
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
	/** Screenshot veri: il primo fa anche da copertina della scheda */
	immagini?: { src: ImageMetadata; alt: string; didascalia: string; verticale?: boolean }[];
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
		stato: 'Fase finale',
		sintesi:
			"Risponde alle domande dei dipendenti di un'azienda usando solo i documenti interni, e indica sempre da dove arriva ogni informazione.",
		racconto: [
			"Nelle aziende le risposte spesso esistono già, sepolte tra procedure, manuali e policy. Bussola le recupera: si scrive una domanda in italiano e si riceve una risposta costruita soltanto sui documenti interni, con le fonti citate.",
			"Per svilupparla ho usato un'azienda fittizia, Meridiana Componenti, con i suoi reparti e i suoi permessi. Su 40 domande di prova non ha mai mostrato un documento a chi non era autorizzato a leggerlo.",
			"Il progetto è alle battute finali: ricerca, risposte con citazioni, permessi, server MCP e valutazione sono completi. Manca solo l'interfaccia web. Funziona in locale con Docker: ho scelto di non pubblicarla in cloud per evitare i costi di hosting.",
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
		// Quando ci sarà l'interfaccia web, aggiungi qui gli screenshot:
		// immagini: [{ src: bussolaRisposta, alt: '...', didascalia: '...' }],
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
