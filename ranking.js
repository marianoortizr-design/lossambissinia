const ramosModuloBasico = [
  "Álgebra I", "Cálculo I", "Física I", "Introducción a la Ingeniería",
  "Álgebra II", "Cálculo II", "Física II",
  "Fundamentos de Computación y Programación", "Química General",
  "Cálculo III", "Ecuaciones Diferenciales",
  "Electricidad y Magnetismo", "Análisis Estadístico"
];

const profesIniciales = [
  {
    id: 1,
    nombre: "Andrés Valenzuela",
    depto: "Matemática y Ciencia de la Computación",
    ramos: ["Cálculo I", "Cálculo II"],
    evaluaciones: 18,
    metodo: "Basada en ejercicios",
    evaluarProm: 4.6,
    exigenciaProm: 3.4,
    recomiendaPct: 94,
    comentario: "Hace ejercicios en pizarra muy parecidos a las PEP. Si vas a clases, pasas.",
    evaluadoPorMi: false
  },
  {
    id: 2,
    nombre: "Claudia Rojas",
    depto: "Matemática y Ciencia de la Computación",
    ramos: ["Álgebra I", "Álgebra II"],
    evaluaciones: 12,
    metodo: "Expositiva",
    evaluarProm: 4.2,
    exigenciaProm: 3.8,
    recomiendaPct: 83,
    comentario: "Apuntes súper ordenados y responde dudas al final de la clase.",
    evaluadoPorMi: false
  },
  {
    id: 3,
    nombre: "Roberto Soto",
    depto: "Física",
    ramos: ["Física I", "Electricidad y Magnetismo"],
    evaluaciones: 24,
    metodo: "Aula invertida",
    evaluarProm: 3.5,
    exigenciaProm: 4.7,
    recomiendaPct: 62,
    comentario: "Domina el ramo pero exige llegar con la materia leída de antes.",
    evaluadoPorMi: false
  }
];

let profesores = JSON.parse(localStorage.getItem("sambi_profes_v2")) || profesIniciales;
let criterioOrden = "evaluar";
let profEvaluandoId = null;

const ramosContainer = document.getElementById("ramos-container");
ramosModuloBasico.forEach(ramo => {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "ramo-toggle";
  btn.textContent = ramo;
  btn.addEventListener("click", () => btn.classList.toggle("selected"));
  ramosContainer.appendChild(btn);
});

function guardarProfes() {
  localStorage.setItem("sambi_profes_v2", JSON.stringify(profesores));
  renderizarLista();
}

function renderizarLista() {
  const listaEl = document.getElementById("lista-profesores");
  listaEl.innerHTML = "";

  const ordenados = [...profesores].sort((a, b) => {
    if (a.evaluaciones === 0) return 1;
    if (b.evaluaciones === 0) return -1;
    if (criterioOrden === "evaluar") return b.evaluarProm - a.evaluarProm;
    if (criterioOrden === "exigencia") return b.exigenciaProm - a.exigenciaProm;
    return b.recomiendaPct - a.recomiendaPct;
  });

  ordenados.forEach((prof, idx) => {
    const card = document.createElement("article");
    card.className = "prof-card-v2";

    const deptoTexto = prof.depto ? prof.depto : "Departamento sin indicar";
    const ramosHTML = prof.ramos.map(r => `<span class="ramo-chip-sm">${r}</span>`).join("");

    let cuerpoMetricas = "";
    if (prof.evaluaciones === 0) {
      cuerpoMetricas = `<p style="font-size:0.85rem; color:#5A6562; margin-top:8px;">Sin evaluaciones todavía.</p>`;
    } else {
      cuerpoMetricas = `
        <div class="prof-metrics">
          <span class="metric-badge">Método: <strong>${prof.metodo}</strong></span>
          <span class="metric-badge">Forma de evaluar: <strong>${prof.evaluarProm.toFixed(1)} / 5</strong></span>
          <span class="metric-badge">Exigencia: <strong>${prof.exigenciaProm.toFixed(1)} / 5</strong></span>
          <span class="metric-badge">Recomendación: <strong>${Math.round(prof.recomiendaPct)}%</strong></span>
        </div>
        ${prof.comentario ? `<p style="font-size:0.88rem; color:#5A6562; font-style:italic; margin-top:10px; border-left:3px solid #EA7600; padding-left:10px;">"${prof.comentario}"</p>` : ""}
      `;
    }

    card.innerHTML = `
      <div class="prof-card-main">
        <div class="prof-left-info">
          <div class="rank-circle">${idx + 1}</div>
          <div>
            <h2 class="prof-title-v2">${prof.nombre}</h2>
            <p class="prof-dept">${deptoTexto} · ${prof.evaluaciones} ${prof.evaluaciones === 1 ? "evaluación" : "evaluaciones"}</p>
            <div class="prof-ramos-list">${ramosHTML}</div>
          </div>
        </div>
        <div class="prof-card-actions">
          <button type="button" class="btn-eval" ${prof.evaluadoPorMi ? "disabled" : ""}>
            ${prof.evaluadoPorMi ? "Evaluado ✓" : "Evaluar"}
          </button>
          <button type="button" class="btn-trash" title="Eliminar profesor">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
          </button>
        </div>
      </div>
      ${cuerpoMetricas}
    `;

    card.querySelector(".btn-eval").addEventListener("click", () => abrirModalEvaluar(prof));
    card.querySelector(".btn-trash").addEventListener("click", () => {
      profesores = profesores.filter(p => p.id !== prof.id);
      guardarProfes();
    });

    listaEl.appendChild(card);
  });
}

document.querySelectorAll(".sort-pill").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".sort-pill").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    criterioOrden = btn.dataset.sort;
    renderizarLista();
  });
});

document.getElementById("btn-abrir-agregar").addEventListener("click", () => {
  document.getElementById("modal-agregar").classList.add("open");
});

document.querySelectorAll(".modal-close").forEach(btn => {
  btn.addEventListener("click", () => {
    document.getElementById(btn.dataset.close).classList.remove("open");
  });
});

document.getElementById("form-agregar-prof").addEventListener("submit", (e) => {
  e.preventDefault();
  const nombre = document.getElementById("nuevo-nombre").value.trim();
  const depto = document.getElementById("nuevo-depto").value.trim();
  const seleccionados = Array.from(document.querySelectorAll(".ramo-toggle.selected")).map(b => b.textContent);

  if (!nombre) return;

  profesores.push({
    id: Date.now(),
    nombre,
    depto,
    ramos: seleccionados.length > 0 ? seleccionados : ["Módulo Básico"],
    evaluaciones: 0,
    metodo: "",
    evaluarProm: 0,
    exigenciaProm: 0,
    recomiendaPct: 0,
    comentario: "",
    evaluadoPorMi: false
  });

  e.target.reset();
  document.querySelectorAll(".ramo-toggle").forEach(b => b.classList.remove("selected"));
  document.getElementById("modal-agregar").classList.remove("open");
  guardarProfes();
});

function configurarGrupoBotones(selector) {
  document.querySelectorAll(selector).forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(selector).forEach(b => b.classList.remove("selected"));
      btn.classList.add("selected");
    });
  });
}
configurarGrupoBotones("#metodos-grid .method-card");
configurarGrupoBotones("#scale-evaluar .scale-btn");
configurarGrupoBotones("#scale-exigencia .scale-btn");

function abrirModalEvaluar(prof) {
  profEvaluandoId = prof.id;
  document.getElementById("eval-titulo").textContent = `Evaluar a ${prof.nombre}`;
  document.getElementById("modal-evaluar").classList.add("open");
}

document.getElementById("form-evaluar-prof").addEventListener("submit", (e) => {
  e.preventDefault();
  const prof = profesores.find(p => p.id === profEvaluandoId);
  if (!prof) return;

  const metodo = document.querySelector("#metodos-grid .method-card.selected").dataset.metodo;
  const valEvaluar = Number(document.querySelector("#scale-evaluar .scale-btn.selected").dataset.val);
  const valExigencia = Number(document.querySelector("#scale-exigencia .scale-btn.selected").dataset.val);
  const recomienda = document.getElementById("eval-recomienda").checked ? 100 : 0;
  const comentario = document.getElementById("eval-comentario").value.trim();

  const n = prof.evaluaciones;
  prof.evaluarProm = ((prof.evaluarProm * n) + valEvaluar) / (n + 1);
  prof.exigenciaProm = ((prof.exigenciaProm * n) + valExigencia) / (n + 1);
  prof.recomiendaPct = ((prof.recomiendaPct * n) + recomienda) / (n + 1);
  prof.metodo = metodo;
  prof.evaluaciones = n + 1;
  prof.evaluadoPorMi = true;
  if (comentario) prof.comentario = comentario;

  e.target.reset();
  document.getElementById("modal-evaluar").classList.remove("open");
  guardarProfes();
});

renderizarLista();
