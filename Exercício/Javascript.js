function scrollGaleria(id, valor){
    const galeria = document.getElementById(id);
    galeria.scrollBy({
        left: valor,
        behavior: "smooth"
    });
}