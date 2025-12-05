// DÜZELTME 1: Boş tırnak içine HTML'de verdiğimiz ID'yi yazdık
const liste = document.getElementById('kayanliste'); 
const btnLeft = document.getElementById('btnLeft');
const btnRight = document.getElementById('btnRight');

// Sağ Buton
btnRight.addEventListener('click', function() {
    liste.scrollLeft += 200;
});

// DÜZELTME 2: Sol buton tanımlıydı ama görevi yoktu, onu ekledik
btnLeft.addEventListener('click', function() {
liste.scrollLeft -= 200;
});