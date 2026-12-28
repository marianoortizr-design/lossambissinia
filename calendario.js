const meses = [
  "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
  "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
];

let fechaActual = new Date(2026, 11, 1); // Diciembre 2026

const eventosBase = [
  { id: 1, fecha: "2026-12-10", titulo: "PEP 2 Cálculo I", tipo: "pep" },
  { id: 2, fecha: "2026-12-17", titulo: "Entrega Lab Física", tipo: "entrega" },
  { id: 3, fecha: "2026-12-29", titulo: "Cierre de notas", tipo: "otro" },
  { id: 4, fecha: "2027-01-05", titulo: "Examen Álgebra I", tipo: "pep" }
];

let eventos = JSON.parse(localStorage.getItem("sambi_eventos")) || eventosBase;

const mesAnioEl = document.getElementById("mes-anio");
const diasGridEl = document.getElementById("dias-grid");
const listaProximosEl = document.getElementById("lista-proximos");
const inputFechaEl = document.getElementById("evento-fecha");

function guardarYRenderizar() {
  localStorage.setItem("sambi_eventos", JSON.stringify(eventos));
  renderizarCalendario();
}

function eliminarEvento(id) {
  eventos = eventos.filter(ev => ev.id !== id);
  guardarYRenderizar();
}

function renderizarCalendario() {
  const anio = fechaActual.getFullYear();
  const mes = fechaActual.getMonth();

  mesAnioEl.textContent = `${meses[mes]} ${anio}`;
  diasGridEl.innerHTML = "";

  let primerDia = new Date(anio, mes, 1).getDay();
  primerDia = primerDia === 0 ? 6 : primerDia - 1;

  const totalDias = new Date(anio, mes + 1, 0).getDate();

  for (let i = 0; i < primerDia; i++) {
    const emptyCell = document.createElement("div");
    emptyCell.className = "day-cell empty";
    diasGridEl.appendChild(emptyCell);
  }

  for (let dia = 1; dia <= totalDias; dia++) {
    const cell = document.createElement("div");
    cell.className = "day-cell";

    const mesStr = String(mes + 1).padStart(2, "0");
    const diaStr = String(dia).padStart(2, "0");
    const fechaISO = `${anio}-${mesStr}-${diaStr}`;

    const numEl = document.createElement("span");
    numEl.className = "day-number";
    numEl.textContent = dia;
    cell.appendChild(numEl);

    const eventosDelDia = eventos.filter(e => e.fecha === fechaISO);
    eventosDelDia.forEach(ev => {
      const tag = document.createElement("div");
      tag.className = `event-tag ${ev.tipo}`;
      tag.textContent = ev.titulo;
      tag.title = ev.titulo;
      cell.appendChild(tag);
    });

    cell.addEventListener("click", () => {
      document.querySelectorAll(".day-cell").forEach(c => c.classList.remove("selected"));
      cell.classList.add("selected");
      inputFechaEl.value = fechaISO;
    });

    diasGridEl.appendChild(cell);
  }

  renderizarProximos();
}

function renderizarProximos() {
  listaProximosEl.innerHTML = "";
  const ordenados = [...eventos].sort((a, b) => a.fecha.localeCompare(b.fecha));

  if (ordenados.length === 0) {
    listaProximosEl.innerHTML = `<p style="font-size: 0.85rem; color: #5A6562;">No hay fechas guardadas.</p>`;
    return;
  }

  ordenados.forEach(ev => {
    const item = document.createElement("div");
    item.className = "upcoming-item";
    item.innerHTML = `
      <div>
        <strong>${ev.titulo}</strong>
        <span>${ev.fecha}</span>
      </div>
      <button type="button" class="btn-delete" title="Eliminar fecha">✕</button>
    `;

    item.querySelector(".btn-delete").addEventListener("click", () => {
      eliminarEvento(ev.id);
    });

    listaProximosEl.appendChild(item);
  });
}

document.getElementById("btn-prev").addEventListener("click", () => {
  fechaActual.setMonth(fechaActual.getMonth() - 1);
  renderizarCalendario();
});

document.getElementById("btn-next").addEventListener("click", () => {
  fechaActual.setMonth(fechaActual.getMonth() + 1);
  renderizarCalendario();
});

document.getElementById("btn-hoy").addEventListener("click", () => {
  fechaActual = new Date(2026, 11, 1);
  renderizarCalendario();
});

document.getElementById("form-evento").addEventListener("submit", (e) => {
  e.preventDefault();
  const titulo = document.getElementById("evento-titulo").value.trim();
  const fecha = inputFechaEl.value;
  const tipo = document.getElementById("evento-tipo").value;

  if (!titulo || !fecha) return;

  eventos.push({ id: Date.now(), fecha, titulo, tipo });
  document.getElementById("evento-titulo").value = "";

  const [y, m] = fecha.split("-");
  fechaActual = new Date(Number(y), Number(m) - 1, 1);
  guardarYRenderizar();
});

renderizarCalendario();
