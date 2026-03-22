const urlParams = new URLSearchParams(window.location.search);
const nama = urlParams.get('to');

if (nama) {
  document.getElementById("namaTamu").innerText = decodeURIComponent(nama);
}

function bukaUndangan() {
  document.querySelector(".cover").style.display = "none";
  document.getElementById("content").style.display = "block";
  document.getElementById("musik").play();
}
