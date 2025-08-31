function kontak(){
    const btn = document.getElementById("kontak");
    btn.addEventListener("click", function() {
        alert("Terima kasih telah menghubungi saya!");
        window.location.href = "https://wa.me/+62895366900501";
    });
}
