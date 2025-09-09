// ===================
// BUSCA DE NOTÍCIAS
// ===================
const noticias = [
  {
    titulo: "‘Atendimento de bilhões’: Bill Gates trabalha na startup da filha",
    resumo: "Bilionário atuou por um dia no atendimento ao cliente da empresa de Phoebe Gates.",
    link: "noticia1.html"
  },
  {
    titulo: "UE multa Google em €2,9 bi; Trump ameaça investigar o bloco",
    resumo: "Big tech é acusada de favorecer seus próprios serviços de anúncios online.",
    link: "noticia2.html"
  },
  {
    titulo: "iPhone 17 será lançado na terça; veja o que esperar do evento",
    resumo: "Apple deve anunciar versão mais fina do iPhone e novos AirPods Pro 3.",
    link: "noticia3.html"
  }
];

const container = document.getElementById("noticias");
const campoBusca = document.getElementById("campoBusca");

function exibirNoticias(lista) {
  container.innerHTML = "";
  lista.forEach(noticia => {
    const div = document.createElement("div");
    div.className = "noticia";
    div.innerHTML = `
      <h2>${noticia.titulo}</h2>
      <p>${noticia.resumo}</p>
      <a href="${noticia.link}">
        <button>Leia mais</button>
      </a>
    `;
    container.appendChild(div);
  });
}

if (container && campoBusca) {
  exibirNoticias(noticias);

  campoBusca.addEventListener("input", () => {
    const termo = campoBusca.value.toLowerCase();
    const filtradas = noticias.filter(noticia =>
      noticia.titulo.toLowerCase().includes(termo) ||
      noticia.resumo.toLowerCase().includes(termo)
    );
    exibirNoticias(filtradas);
  });
}

// ===================
// PERFIL DO USUÁRIO
// ===================
const formPerfil = document.getElementById("formPerfil");

if (formPerfil) {
  // Cria área para exibir os dados
  const resultado = document.createElement("div");
  resultado.id = "dadosPerfil";
  resultado.style.marginTop = "40px";
  formPerfil.parentNode.appendChild(resultado);

  formPerfil.addEventListener("submit", function (e) {
  e.preventDefault();

  const campos = formPerfil.querySelectorAll("input, select");
  const dados = {};

  campos.forEach(campo => {
    const nome = campo.placeholder || campo.name || "Campo";
    const valor = campo.value.trim();
    if (valor) {
      dados[nome] = valor;
    }
  });

  let html = `<h3>Perfil cadastrado:</h3><ul>`;
  for (const chave in dados) {
    html += `<li><strong>${chave}:</strong> ${dados[chave]}</li>`;
  }
  html += `</ul>`;

  // Botões após salvar
  html += `
    <div class="botoes-pos-salvar">
      <a href="index.html" class="btn-voltar">← Voltar para o início</a>
      <button id="btnAlterar" class="btn-salvar">Alterar perfil</button>
    </div>
  `;

  resultado.innerHTML = html;
  formPerfil.style.display = "none";

  // Reexibir formulário ao clicar em "Alterar perfil"
  const btnAlterar = document.getElementById("btnAlterar");
  btnAlterar.addEventListener("click", () => {
    resultado.innerHTML = "";
    formPerfil.style.display = "flex";
  });
});

}

// ===================
// FOTO DE PERFIL
// ===================
const fotoInput = document.getElementById("fotoInput");
const previewFoto = document.getElementById("previewFoto");
const removerFoto = document.getElementById("removerFoto");

// Carrega imagem salva, se existir
const imagemSalva = localStorage.getItem("fotoPerfil");
if (imagemSalva && previewFoto) {
  previewFoto.src = imagemSalva;
}

if (fotoInput && previewFoto) {
  fotoInput.addEventListener("change", function () {
    const file = fotoInput.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = function (e) {
        const imagemBase64 = e.target.result;
        previewFoto.src = imagemBase64;
        localStorage.setItem("fotoPerfil", imagemBase64);
      };
      reader.readAsDataURL(file);
    }
  });
}

if (removerFoto && previewFoto) {
  removerFoto.addEventListener("click", () => {
    localStorage.removeItem("fotoPerfil");
    previewFoto.src = "https://via.placeholder.com/100";
    if (fotoInput) fotoInput.value = "";
  });
}

const cepInput = document.getElementById("cep");

let cepTimer;

if (cepInput) {
  cepInput.addEventListener("input", () => {
    clearTimeout(cepTimer);

    const cep = cepInput.value.replace(/\D/g, "");

    if (cep.length === 8) {
      cepTimer = setTimeout(() => {
        fetch(`https://viacep.com.br/ws/${cep}/json/`)
          .then(response => response.json())
          .then(data => {
            if (!data.erro) {
              document.getElementById("rua").value = data.logradouro || "";
              document.getElementById("bairro").value = data.bairro || "";
              document.getElementById("cidade").value = data.localidade || "";
              document.getElementById("estado").value = data.uf || "";
            } else {
              alert("CEP não encontrado.");
            }
          })
          .catch(() => {
            alert("Erro ao buscar o CEP.");
          });
      }, 500); // espera 500ms após digitação
    }
  });
}
