const button = document.querySelector(".sound-button");
const sea = document.querySelector(".sea");

const names = ["Kick", "Tom", "Chimes"];
const colors = ["#a9caff", "#ffa968", "#c5a0ff"];
const notes = ["C2", "G2", "E6"];

let selected = 0;
let instruments;

button.addEventListener("click", () => {
  selected = (selected + 1) % names.length;
  button.textContent = names[selected];
  button.style.backgroundColor = colors[selected];
});

document.body.addEventListener("click", async (event) => {
  if (button.contains(event.target)) return;

  const sound = selected;
  await Tone.start();

  if (!instruments) {
    instruments = [
      new Tone.MembraneSynth().toDestination(),
      new Tone.MembraneSynth({ octaves: 2 }).toDestination(),
      new Tone.Synth({ oscillator: { type: "sine" } }).toDestination()
    ];
  }

  const landingY = sea.offsetTop - 24;
  const startY = Math.min(event.clientY, landingY);

  const drop = document.createElement("div");
  drop.className = "drop";
  drop.style.left = `${event.clientX - 10}px`;
  drop.style.top = `${startY}px`;
  drop.style.backgroundColor = colors[sound];
  document.body.append(drop);

  const fall = drop.animate(
    { transform: ["translateY(0)", `translateY(${landingY - startY}px)`] },
    { duration: 450, easing: "ease-in", fill: "forwards" }
  );

  fall.onfinish = () => {
    drop.remove();
    instruments[sound].triggerAttackRelease(notes[sound], "16n");
  };
});