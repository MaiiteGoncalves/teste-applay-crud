//ler do local storage aqui
let candidatos = [
  { id: "1", cpf: "42604610876", nome: "Lucas Vieira Dias", celular: "11957770782", email: "lvdias98@gmail.com", sexo: "Masculino", nascimento: "01/12/1998", skills: { html: true, css: true, js: true } },
  { id: "2", cpf: "42604610876", nome: "Nelson Santana", celular: "11957770782", email: "lvdias98@gmail.com", sexo: "Masculino", nascimento: "01/12/1998", skills: { html: true, css: true, js: true } },
];

const candidatosSalvos = localStorage.getItem('candidatos');
if (candidatosSalvos) {
  candidatos = JSON.parse(candidatosSalvos);
}

function cpfValido(cpf) {
  const digits = String(cpf).replace(/\D/g, "");

  if (digits.length !== 11 || /^(\d)\1{10}$/.test(digits)) {
    return false;
  }

  let soma = 0;
  let resto;

  for (let i = 1; i <= 9; i++) {
    soma += parseInt(digits.substring(i - 1, i), 10) * (11 - i);
  }
  resto = (soma * 10) % 11;
  if (resto === 10 || resto === 11) resto = 0;
  if (resto !== parseInt(digits.substring(9, 10), 10)) return false;

  soma = 0;
  for (let i = 1; i <= 10; i++) {
    soma += parseInt(digits.substring(i - 1, i), 10) * (12 - i);
  }
  resto = (soma * 10) % 11;
  if (resto === 10 || resto === 11) resto = 0;
  if (resto !== parseInt(digits.substring(10, 11), 10)) return false;

  return true;
}

function limparCamposModal() {
  document.getElementById("id").value = "";
  document.getElementById("cpf").value = "";
  document.getElementById("nome").value = "";
  document.getElementById("celular").value = "";
  document.getElementById("email").value = "";
  document.getElementById("sexoMasculino").checked = true;
  document.getElementById("nascimento").value = "";
  document.getElementById("skillHtml").checked = false;
  document.getElementById("skillCss").checked = false;
  document.getElementById("skillJs").checked = false;
  document.getElementById("skillBootstrap").checked = false;
}

function abrirModal(candidato) {
  if (candidato) {
    document.getElementById("id").value = candidato.id;
    document.getElementById("cpf").value = candidato.cpf;
    document.getElementById("nome").value = candidato.nome;
    document.getElementById("celular").value = candidato.celular;
    document.getElementById("email").value = candidato.email;
    if(candidato.sexo=='Masculino'){
      document.getElementById("sexoMasculino").checked = true;
    }else{
      document.getElementById("sexoFeminino").checked = true;
    }
    document.getElementById("nascimento").value = candidato.nascimento.split('/').reverse().join('-');
    document.getElementById("skillHtml").checked = candidato.skills.html;
    document.getElementById("skillCss").checked = candidato.skills.css;
    document.getElementById("skillJs").checked = candidato.skills.js;
    document.getElementById("skillBootstrap").checked = candidato.skills.bootstrap;
  }  else {
    limparCamposModal();
  }

  $('#candidatoModal').modal('show');
}

function fecharModal() {
  $('#candidatoModal').modal('hide');
  $('body').removeClass('modal-open');
  $('body').removeAttr('style');
  $('.modal-backdrop').remove();

  document.getElementById("id").value = "";
  document.getElementById("cpf").value = "";
  document.getElementById("nome").value = "";
  document.getElementById("celular").value = "";
  document.getElementById("email").value = "";
  document.getElementById("sexoMasculino").checked = true;
  document.getElementById("nascimento").value = '';
  document.getElementById("skillHtml").checked = false;
  document.getElementById("skillCss").checked = false;
  document.getElementById("skillJs").checked = false;
  document.getElementById("skillBootstrap").checked = false;
}

function salvar() {
  let id = document.getElementById("id").value;
  let cpf = document.getElementById("cpf").value.replace(/\D/g, "");
  let nome = document.getElementById("nome").value;
  let celular = document.getElementById("celular").value.replace(/\D/g, "");
  let email = document.getElementById("email").value;
  let nascimento = document.getElementById("nascimento").value.split('-').reverse().join('/');
  let anoNasc = Number(nascimento.split("/")[2]);
  let idade = new Date().getFullYear() - anoNasc;
  let sexo = document.getElementById("sexoMasculino").checked;
  let skillHtml = document.getElementById("skillHtml").checked;
  let skillCss = document.getElementById("skillCss").checked;
  let skillJs = document.getElementById("skillJs").checked;
  let skillBootstrap = document.getElementById("skillBootstrap").checked;

  // Fazer validações aqui

if (!cpf || !nome || !celular || !email || !nascimento) {
    alertaAviso("Por favor, preencha todos os campos obrigatórios.");
    return;
  }

if (!skillHtml && !skillCss && !skillJs && !skillBootstrap) {
    alertaAviso("Por favor, selecione pelo menos uma habilidade.");
    return;
  }

  // Fazer validações aqui

  if (!cpfValido(cpf)) { 
    alertaAviso("Por favor, informe um CPF válido.");
    return;
  }
  if (nome.trim().split(" ").length < 2) {
  alertaAviso("Por favor, digite o nome completo.");
  return;
}
  if (!/^\d{11}$/.test(celular)) {
    alertaAviso("Por favor, informe um número de celular válido ( 11 dígitos).");
    return;
  } 
 if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    alertaAviso("Por favor, informe um e-mail válido.");
    return;
  }
  if (!/^\d{2}\/\d{2}\/\d{4}$/.test(nascimento)) {
    alertaAviso("Por favor, informe uma data de nascimento válida (dd/mm/aaaa).");
    return;
  }

  if (idade <= 16) {
    alertaAviso("O candidato não pode se cadastrar, pois é menor de idade.");
    return;
  }

  if (candidatos.some((c) => c.cpf === cpf && String(c.id) !== String(id))) {
  alertaAviso("Já existe um candidato cadastrado com este CPF.");
  return;
}

   let candidato = {
    id: id!=''?id:new Date().getTime(),
    cpf: cpf,
    nome: nome,
    celular: celular,
    email: email,
    sexo: sexo?'Masculino':'Feminino',
    nascimento: nascimento,
    skills: {
      html: skillHtml,
      css: skillCss,
      js: skillJs,
      bootstrap: skillBootstrap
    }
  };

  if(id!=''){
    let checkCandidato = candidatos.find(e=>e.id == candidato.id);
    checkCandidato.cpf = candidato.cpf;
    checkCandidato.nome = candidato.nome;
    checkCandidato.celular = candidato.celular;
    checkCandidato.email = candidato.email;
    checkCandidato.sexo = candidato.sexo;
    checkCandidato.nascimento = candidato.nascimento;
    checkCandidato.skills = candidato.skills;
  }else{
    candidatos.push(candidato);
  }

  //salvar a lista de canditatos atualizada no local storage
  localStorage.setItem('candidatos', JSON.stringify(candidatos));

  fecharModal();
  listarCandidatos();
}

function alertaAviso(mensagem) {
  Swal.fire({
    title: "Atenção",
    text: mensagem,
    icon: "warning",
    confirmButtonColor: "#dd6060",
    confirmButtonText: "OK"
  });
}

function listarCandidatos() {
  let tabela = document.getElementById("table-body");
  tabela.innerHTML = '';

  for (let candidato of candidatos) {
    let linha = document.createElement("tr");

    let colunaCpf = document.createElement("td");
    let colunaNome = document.createElement("td");
    let colunaCelular = document.createElement("td");
    let colunaEmail = document.createElement("td");
    let colunaSexo = document.createElement("td");
    let colunaNascimento = document.createElement("td");
    let colunaSkills = document.createElement("td");
    let colunaEditar = document.createElement("td");
    let colunaRemover = document.createElement("td");

    // Funcionalidades botão editar
    let botaoEditar = document.createElement("button");
    botaoEditar.className = "btn-editar";
    botaoEditar.innerHTML = '<i class="fa-solid fa-pen-to-square"></i>';
    botaoEditar.onclick = function () {
      console.log('editar');
      abrirModal(candidato);
    }

    // Funcionalidades botão remover
    let botaoRemover = document.createElement("button");
    botaoRemover.className = "btn-remover";
    botaoRemover.innerHTML = '<i class="fa-solid fa-trash-can"></i>';
    botaoRemover.onclick = function () {
     Swal.fire({
        title: "Tem certeza?",
        text: `Deseja realmente tirar ${candidato.nome} desta lista?`,
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#dd6060",
        cancelButtonColor: "#6c757d",
        confirmButtonText: "Sim, remover!",
        cancelButtonText: "Cancelar"
      }).then((result) => {
        if (result.isConfirmed) {
          candidatos = candidatos.filter((c) => String(c.id) !== String(candidato.id));
          localStorage.setItem('candidatos', JSON.stringify(candidatos));
          listarCandidatos();

          Swal.fire({
            title: "Removido!",
            text: `${candidato.nome} foi removido desta lista.`,
            icon: "success",
            confirmButtonColor: "#dd6060"
          });
        }
      });
    };

    let arrSkills = [];
    if(candidato.skills.html){
      arrSkills.push('HTML');
    }
    if(candidato.skills.css){
      arrSkills.push('CSS');
    }
    if(candidato.skills.js){
      arrSkills.push('JS');
    }
    if(candidato.skills.bootstrap){
      arrSkills.push('Bootstrap');
    }

    colunaCpf.appendChild(document.createTextNode(candidato.cpf));
    colunaNome.appendChild(document.createTextNode(candidato.nome));
    colunaCelular.appendChild(document.createTextNode(candidato.celular));
    colunaEmail.appendChild(document.createTextNode(candidato.email));
    colunaSexo.appendChild(document.createTextNode(candidato.sexo));
    colunaNascimento.appendChild(document.createTextNode(candidato.nascimento));
    colunaSkills.appendChild(document.createTextNode(arrSkills.join(', ')));
    colunaEditar.appendChild(botaoEditar);
    colunaRemover.appendChild(botaoRemover);

    linha.appendChild(colunaCpf);
    linha.appendChild(colunaNome);
    linha.appendChild(colunaCelular);
    linha.appendChild(colunaEmail);
    linha.appendChild(colunaSexo);
    linha.appendChild(colunaNascimento);
    linha.appendChild(colunaSkills);
    linha.appendChild(colunaEditar);
    linha.appendChild(colunaRemover);

    tabela.appendChild(linha);
  }
}

listarCandidatos();

//Trecho resposável pelo filtro da tabela
$(document).ready(function () {
  $("#cpf").mask("000.000.000-00");
  $("#celular").mask("(00) 00000-0000");

  $("#search").on("keyup", function () {
    var value = $(this).val().toLowerCase();
    $("#candidatos tbody tr").filter(function () {
      $(this).toggle($(this).text().toLowerCase().indexOf(value) > -1);
    });
  });

  $("#candidatoModal").on("hidden.bs.modal", function () {
    limparCamposModal();
  });
});
