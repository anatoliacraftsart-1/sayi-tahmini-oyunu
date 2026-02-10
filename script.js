let gizliSayi = Math.floor(Math.random() * 100) + 1;
let hak = 5; // Toplam 5 hak veriyoruz

const input = document.getElementById("tahminInput");
const buton = document.getElementById("tahminButonu");
const mesaj = document.getElementById("mesaj");
const tekrarButonu = document.getElementById("tekrarButonu");

buton.addEventListener("click", () => {
    const tahmin = Number(input.value);
    
    // Hak sayısını azalt
    hak--;

    if (tahmin === gizliSayi) {
        mesaj.innerText = `TEBRİKLER! 🎉 Kalan ${hak} hakkın varken bildin.`;
        document.body.style.backgroundColor = "#2ecc71";
        oyunBitti();
    } else if (hak === 0) { // Haklar bittiyse
        mesaj.innerText = `KAYBETTİN! 💀 Gizli sayı şuydu: ${gizliSayi}`;
        document.body.style.backgroundColor = "#e74c3c"; // Ekranı kırmızı yap
        oyunBitti();
    } else if (tahmin < gizliSayi) {
        mesaj.innerText = `Daha YUKARI! 📈 (Kalan Hak: ${hak})`;
        mesaj.style.color = "#e67e22";
    } else {
        mesaj.innerText = `Daha AŞAĞI! 📉 (Kalan Hak: ${hak})`;
        mesaj.style.color = "#e67e22";
    }
    
    input.value = "";
    input.focus();
});

function oyunBitti() {
    buton.style.display = "none";
    input.style.display = "none"; // Giriş kutusunu da gizle
    tekrarButonu.style.display = "block";
}

tekrarButonu.addEventListener("click", () => {
    location.reload();
});