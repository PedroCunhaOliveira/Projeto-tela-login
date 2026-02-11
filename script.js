const modal = document.getElementById("modal");
const openBtn = document.getElementById("openModal");
const closeBtn = document.getElementById("closeModal");
const createBtn = document.getElementById("createAccount");

const senhaInput = document.getElementById("newSenha");
const erroSenha = document.getElementById("senhaErro");

/* MODAL */
openBtn.onclick = () => modal.classList.add("active");
closeBtn.onclick = () => modal.classList.remove("active");


/* MOSTRAR/OCULTAR SENHA */
document.querySelectorAll(".toggle").forEach(toggle => {
  toggle.onclick = () => {
    const input = document.getElementById(toggle.dataset.target);
    input.type = input.type === "password" ? "text" : "password";
  };
});


/* IDADES 18–120 */
const select = document.getElementById("idadeSelect");

for (let i = 18; i <= 120; i++) {
  const option = document.createElement("option");
  option.value = i;
  option.textContent = i + " anos";
  select.appendChild(option);
}


/* ⭐ REGEX SENHA FORTE */
const regexSenha =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;


/* ⭐ VALIDAÇÃO EM TEMPO REAL */
senhaInput.addEventListener("input", () => {

  if (!regexSenha.test(senhaInput.value)) {

    erroSenha.style.display = "block";
    erroSenha.style.color = "red";
    erroSenha.textContent = "Senha fraca ❌";

    senhaInput.classList.add("erroInput");
    senhaInput.classList.remove("sucessoInput");

  } else {

    erroSenha.style.display = "block";
    erroSenha.style.color = "green";
    erroSenha.textContent = "Senha forte ✅";

    senhaInput.classList.add("sucessoInput");
    senhaInput.classList.remove("erroInput");
  }
});


/* CRIAR CONTA */
createBtn.onclick = () => {
  const email = document.getElementById("newEmail").value.trim();
  const senha = senhaInput.value.trim();
  const idade = select.value;

  if (!email || !senha || !idade) {
    alert("Preencha todos os campos!");
    return;
  }

  if (!email.endsWith("@gmail.com")) {
    alert("Só é permitido cadastrar emails @gmail.com");
    return;
  }

  /* ⭐ BLOQUEIA SE SENHA INVÁLIDA */
  if (!regexSenha.test(senha)) {
    alert("Senha não atende os requisitos!");
    return;
  }

  alert("Conta criada com sucesso");
  modal.classList.remove("active");
};
