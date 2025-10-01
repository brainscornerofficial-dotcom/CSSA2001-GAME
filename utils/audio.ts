const playSound = (audio: HTMLAudioElement) => {
    // Allows playing the sound again before it has finished
    audio.currentTime = 0;
    // Set volume to be subtle
    audio.volume = 0.5;
    // Play the sound, and catch potential errors if the user hasn't interacted with the page yet.
    // Browsers often block audio until a user interaction.
    audio.play().catch(e => console.error("Error playing sound:", e));
};

// A short, pleasant "pop" sound for a correct word
const foundSound = new Audio(
  'data:audio/wav;base64,UklGRlIAAABXQVZFZm10IBAAAAABAAEAiLkAAIh5AQACABAAZGF0YcABAAC9/r3+v/7A/swC2gNhDEgPLhMhFaoXNBgDGe4beB6aH0EgJCGCIjUjHyQ7JT8mNyddKLopOyswLRYu9i4/MP8w/zJJM5E0NjUfNw84BTk3Of86SjtSO+s9Gj5CPzw/7kExQpxDEUSiRY5GJEdHSStK30w5TkBPJ1E/Us9VO1hPWX9bSWB/YI1iUWWqZpxnpGqja7RtvG/GcNRz+3XJeep9CX61gAyC74XLiM6LLOQ85lDpGOg865fu1fA08hX0WfXV+Fr5V/ra+9sA/gH/BwEIAg==');

// A soft "click" or "buzz" for an incorrect word
const notFoundSound = new Audio(
  'data:audio/wav;base64,UklGRmAAAABXQVZFZm10IBAAAAABAAEAiLkAAIh5AQACABAAZGF0YVgAAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIA==');

// A cheerful "chime" or "jingle" for game completion
const completeSound = new Audio(
  'data:audio/wav;base64,UklGRqgAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YYAAAACAgIAAVQCdAE4AvgBqAL4AaQC/AGwAxgBrAMgAbADLAGkAwgBmAMIAZADBAGUAvwBlALwAZQC5AGYAtgBnALIAbQCtAHAAqwB0AKoAeACqAHoAqgB/AKgAgwCnAIgAowCRAKAAkQCiAJIAoACRAKAAkQChAJIAogCTAKIAkwCjAJQAowCVAJ8AlwCfAJsAnACdAJ4AngCeAJ4AnQCfAJ0AogCiAKQApgCnAKgAqwCtAK4AsACzALcAuQC9AMEAwgDDAMUAxADFAMQAxQDEAMUAxADFAMMAwwDCAMEAwQC/AL4AvAC5ALcAtgCyALEArwCtAKoAqACkAKAA');

export const playFoundSound = () => playSound(foundSound);
export const playNotFoundSound = () => playSound(notFoundSound);
export const playCompleteSound = () => playSound(completeSound);
