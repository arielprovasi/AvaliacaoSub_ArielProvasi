function formatarData(dataIso) {
  if (!dataIso || !dataIso.includes("-")) {
    return dataIso;
  }

  const partes = dataIso.split("-");
  const data = new Date(partes[0], partes[1] - 1, partes[2]);
  return data.toLocaleDateString("pt-BR");
}

function exibirDados(event) {
  event.preventDefault();

  const form = document.getElementById("formContato");
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  const nome = document.getElementById("ipNome").value;
  const email = document.getElementById("ipEmail").value;
  const telefone = document.getElementById("ipTelefone").value;
  const dataNascimento = formatarData(
    document.getElementById("ipDataNascimento").value,
  );
  const conheceuSelect = document.getElementById("slConheceu");
  const conheceu = conheceuSelect.options[conheceuSelect.selectedIndex].text;
  const mensagem = document.getElementById("txMensagem").value;

  document.getElementById("pNome").innerText = "Nome: " + nome;
  document.getElementById("pEmail").innerText = "E-mail: " + email;
  document.getElementById("pTelefone").innerText = "Telefone: " + telefone;
  document.getElementById("pDataNascimento").innerText =
    "Data de Nascimento: " + dataNascimento;
  document.getElementById("pConheceu").innerText =
    "Onde nos conheceu: " + conheceu;
  document.getElementById("pMensagem").innerText = "Mensagem: " + mensagem;

  document.getElementById("confirmacao").hidden = false;
  document.getElementById("confirmacao").scrollIntoView({ behavior: "smooth" });
}

function confirmarEnvio() {
  alert(
    "Formulário enviado com sucesso! A equipe Pulse Digital News entrará em contato em breve.",
  );
  limparFormulario();
}

function limparFormulario() {
  document.getElementById("formContato").reset();
  document.getElementById("confirmacao").hidden = true;
  document.getElementById("pNome").innerText = "";
  document.getElementById("pEmail").innerText = "";
  document.getElementById("pTelefone").innerText = "";
  document.getElementById("pDataNascimento").innerText = "";
  document.getElementById("pConheceu").innerText = "";
  document.getElementById("pMensagem").innerText = "";
}
