const inpt = document.querySelector("input");
const btnUpdate = document.querySelector(".UpDate");
const tela = document.querySelector(".tela");
const ListaVideos = document.querySelector(".videos");

let capas = [];

function thumbToEmbed(url) {
  const id = url.match(/[^/]+(?=\/[^/]+$)/)[0];
  return "https://www.youtube.com/embed/" + id + "?autoplay=1";
}

btnUpdate.addEventListener("click", () => {

  if(inpt.value.length >20){

  ListaVideos.textContent = "";

  capas = inpt.value.split(",").map(item => item.trim());
  inpt.value = "";

  capas.forEach(url => {
    const capa = document.createElement("img");
    capa.classList.add("capa");
    capa.src = url;
    ListaVideos.appendChild(capa);

    capa.addEventListener("click", () => {
      tela.src = thumbToEmbed(url);
    });
  
  });
}
});
