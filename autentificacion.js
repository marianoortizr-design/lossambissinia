document.addEventListener("DOMContentLoaded", () => {
  const topbarRight = document.querySelector(".topbar-right");
  if (!topbarRight) return;

  // Crear el modal de acceso dinámicamente
  const modalHTML = `
    <div id="modal-login" class="modal-backdrop">
      <div class="modal-box" style="max-width: 420px;">
        <button type="button" id="cerrar-login" class="modal-close">✕</button>
        <h2>Acceso estudiantes</h2>
        <p class="modal-sub">Ingresa con tu correo institucional para validar tu cuenta en la comunidad.</p>
        <form id="form-login-usach">
          <div class="form-group">
            <label for="input-correo-usach">Correo institucional</label>
            <input type="email" id="input-correo-usach" placeholder="nombre.apellido@usach.cl" required>
            <small id="login-error" style="color: #9B1C1C; display: none; margin-top: 6px; font-size: 0.8rem;">
              Debes usar un correo terminado en @usach.cl
            </small>
          </div>
          <button type="submit" class="btn-primary btn-full" style="border:none; cursor:pointer; font-family:inherit;">
            Ingresar a SAMBI
          </button>
        </form>
      </div>
    </div>
  `;
  document.body.insertAdjacentHTML("beforeend", modalHTML);

  const modal = document.getElementById("modal-login");
  const form = document.getElementById("form-login-usach");
  const inputCorreo = document.getElementById("input-correo-usach");
  const errorMsg = document.getElementById("login-error");

  function actualizarBarra() {
    const correoGuardado = localStorage.getItem("sambi_usuario");
    if (correoGuardado) {
      topbarRight.innerHTML = `
        <span class="user-email">${correoGuardado}</span>
        <button type="button" id="btn-cerrar-sesion" class="btn-outline-sm" style="cursor:pointer; font-family:inherit;">Salir</button>
      `;
      document.getElementById("btn-cerrar-sesion").addEventListener("click", () => {
        localStorage.removeItem("sambi_usuario");
        actualizarBarra();
      });
    } else {
      topbarRight.innerHTML = `
        <button type="button" id="btn-abrir-login" class="btn-outline-sm" style="cursor:pointer; font-family:inherit;">Acceso @usach.cl</button>
      `;
      document.getElementById("btn-abrir-login").addEventListener("click", () => {
        errorMsg.style.display = "none";
        modal.classList.add("open");
        inputCorreo.focus();
      });
    }
  }

  document.getElementById("cerrar-login").addEventListener("click", () => {
    modal.classList.remove("open");
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const correo = inputCorreo.value.trim().toLowerCase();
    if (!correo.endsWith("@usach.cl")) {
      errorMsg.style.display = "block";
      return;
    }
    localStorage.setItem("sambi_usuario", correo);
    modal.classList.remove("open");
    form.reset();
    actualizarBarra();
  });

  actualizarBarra();
});
