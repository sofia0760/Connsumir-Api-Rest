const apiBase = 'https://pokeapi.co/api/v2/pokemon/';

const elements = {
	image: document.getElementById('pokemon-image'),
	name: document.getElementById('pokemon-name'),
	types: document.getElementById('pokemon-types'),
	id: document.getElementById('pokemon-id'),
	prevBtn: document.getElementById('prev-btn'),
	nextBtn: document.getElementById('next-btn'),
	randomBtn: document.getElementById('random-btn')
};

let currentId = 1;

async function fetchPokemon(id){
	try{
		const res = await fetch(apiBase + id);
		if(!res.ok) throw new Error('Pokemon no encontrado');
		const data = await res.json();
		return data;
	}catch(err){
		console.error(err);
		return null;
	}
}

function clearUI(){
	elements.image.src = '';
	elements.name.textContent = 'Cargando...';
	elements.types.innerHTML = '';
	elements.id.textContent = '';
}

function renderPokemon(data){
	if(!data){
		elements.name.textContent = 'No encontrado';
		elements.image.src = '';
		elements.types.innerHTML = '';
		elements.id.textContent = '';
		return;
	}

	const art = data.sprites.other?.['official-artwork']?.front_default || data.sprites.front_default || '';
	elements.image.src = art;
	elements.image.alt = data.name;
	elements.name.textContent = data.name;
	elements.id.textContent = `#${data.id}`;

	elements.types.innerHTML = '';
	data.types.forEach(t=>{
		const div = document.createElement('div');
		div.className = `type ${t.type.name}`;
		div.textContent = t.type.name;
		elements.types.appendChild(div);
	});

	elements.prevBtn.disabled = data.id <= 1;
}

async function loadPokemon(id){
	clearUI();
	const data = await fetchPokemon(id);
	if(data) currentId = data.id;
	renderPokemon(data);
}

elements.prevBtn.addEventListener('click', ()=>{ if(currentId>1) loadPokemon(currentId-1) });
elements.nextBtn.addEventListener('click', ()=> loadPokemon(currentId+1));
elements.randomBtn.addEventListener('click', ()=> {
	const randomId = Math.floor(Math.random() * 1025) + 1;
	loadPokemon(randomId);
});

// Cargar inicial
loadPokemon(currentId);

// Permitir navegar con teclas izquierda/derecha
window.addEventListener('keydown', (e)=>{
	if(e.key === 'ArrowLeft') elements.prevBtn.click();
	if(e.key === 'ArrowRight') elements.nextBtn.click();
});
