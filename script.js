const message = `Beraber birbirimizi üzeceğimizi düşünüyor olabilirsin.
Belki de haklısın...

Ama ben bazı şeyleri hemen silemiyorum.

Bence sen de alışamadın.

Ben sensiz yapamıyorum.

Düşünmeden olmuyor.

Beraber iyi de zaman geçirdik,
kötü de...

Hepsi birbirinden güzeldi.

Hayatta böyle biri olabileceğimi düşünmezdim.

İlk çiçeklerimi...
İlk hediyelerimi...

Bir kıza aldım.

Bir kızdan ilk hediyemi aldım.

İlklerimi seninle yaşadım.

Az önce salıncakta sallandığımız video çıktı karşıma.

Bayağı duygusallaştım.

Erkek adamım ama konu sevdiğim kadın olunca sulu gözlüyüm.

Bunları okurken ne hissedeceğini bilmiyorum.

Umarım beni eskisi gibi sevebilirsin.

Eskiden olan güven sorunlarımı sana yansıttıysam affet.

Şunu bilmeni istiyorum...

Sana her konuda inanıyorum. 🤍`;

function startStory() {
  document.querySelector(".hero").style.display = "none";
  document.getElementById("story").style.display = "block";

  let i = 0;
  const area = document.getElementById("typewriter");

  const timer = setInterval(() => {
    area.innerHTML += message.charAt(i);
    i++;

    if (i >= message.length) {
      clearInterval(timer);
    }
  }, 35);
}

function love() {
  for (let i = 0; i < 80; i++) {
    let heart = document.createElement("div");
    heart.className = "heart";
    heart.innerHTML = Math.random() > 0.5 ? "🤍" : "💙";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.bottom = "-20px";
    heart.style.animationDuration = (2 + Math.random() * 3) + "s";

    document.body.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 5000);
  }

  setTimeout(() => {
    alert("Belki de bu hikâyenin sonu olmak zorunda değil... 🤍");
  }, 500);
}

const no = document.getElementById("no");

if (no) {
  let count = 0;

  function moveButton() {
    if (count < 6) {
      const x = Math.random() * (window.innerWidth - 160);
      const y = Math.random() * (window.innerHeight - 80);

      no.style.position = "fixed";
      no.style.left = x + "px";
      no.style.top = y + "px";

      count++;
    }
  }

  no.addEventListener("mouseover", moveButton);
  no.addEventListener("touchstart", moveButton);

  no.onclick = function () {
    alert("Sorun değil... Beklemeye razıyım. 🤍");
  };
}