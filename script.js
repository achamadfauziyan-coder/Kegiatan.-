const fileInput = document.getElementById("fileInput")
const previewImg = document.getElementById("previewImg")
const namaKegiatan = document.getElementById("namaKegiatan")
const judulKegiatan = document.getElementById("judulKegiatan")

fileInput.addEventListener("change", function () {
  const file = this.files[0]
  const nama = namaKegiatan.value.trim()

  if (!nama) {
    alert("Silakan isi nama kegiatan terlebih dahulu.")
    return
  }

  if (!file || !file.type.startsWith("image/")) {
    alert("Mohon upload file gambar.")
    return
  }

  const reader = new FileReader()
  reader.onload = function () {
    judulKegiatan.textContent = nama
    previewImg.src = reader.result
    previewImg.style.display = "block"
  }

  reader.readAsDataURL(file)
})