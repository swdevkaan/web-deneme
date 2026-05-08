// script.js - Kısa Test Versiyonu

// Uyarı Popup'ını Kapatma
function acceptWarning() {
    const warning = document.getElementById('warningOverlay');
    if(warning) {
        warning.style.display = 'none';
    }
}

function rejectWarning() {
    alert("Kaçamazsın... Ama yine de deneyebilirsin. (Sayfa kapatılacak)");
    window.location.href = "about:blank"; // Kaçış
}

// Basit Hikaye Açma Fonksiyonu (Modal yerine alert ile test için)
function openStory(storyId) {
    alert("Bu hikaye henüz kilitli. Karanlık yeterince çökmedi...");
}

// Basit İletişim Formu Engelleme
function submitForm(event) {
    event.preventDefault();
    alert("Ruhun başarıyla teslim alındı. Yakında iletişime geçeceğiz.");
    document.getElementById('contactForm').reset();
}

// Sayfa yüklendiğinde daktilo efekti
window.onload = function() {
    const text = "Sadece cesaretin varsa aşağı in...";
    const typewriter = document.getElementById('typewriter');
    let i = 0;
    
    if(typewriter) {
        function typeWriter() {
            if (i < text.length) {
                typewriter.innerHTML += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        }
        typeWriter();
    }
};
